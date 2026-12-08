/* Eutopia4D live — one Cloudflare Worker that serves the site and runs the shared room.

   /eutopia4d/room   WebSocket into the Room (a Durable Object). Everyone signed in is in one room; each browser
                     sends where it stands a few times a second, and the room passes that on, together with text
                     chat and the signalling that sets up voice calls directly between browsers (WebRTC).
   everything else   the static site (Workers static assets).

   Who is who comes from Cloudflare Access: the sign-in token (a JWT) is checked here against the team's public
   keys before anyone joins. The email never leaves the server; others see only a nickname.
   Nothing is stored: chat history lives in memory (last 30 messages) and is gone when the room goes idle. */
import { DurableObject } from 'cloudflare:workers';

const MAX_MSG = 16 * 1024;          // bytes per WebSocket message
const POS_MS = 120;                 // at most ~8 position updates a second per person
const CHAT_MS = 800;                // at most a chat message every 0.8 s per person
const CHAT_LEN = 300;
const HISTORY = 30;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (/^\/eutopia4d\/room\/?$/.test(url.pathname)) {
      if ((req.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return new Response('WebSocket only', { status: 426 });
      const who = await identity(req, env, url);
      if (!who) return new Response('Sign in first', { status: 401 });
      const h = new Headers(req.headers);
      h.set('x-eutopia-email', who.email);
      return env.ROOM.get(env.ROOM.idFromName('world')).fetch(new Request(req, { headers: h }));
    }
    return env.ASSETS.fetch(req);
  },
};

// ---- the room -------------------------------------------------------------------------------------------
export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.history = []; }

  async fetch(req) {
    const email = req.headers.get('x-eutopia-email') || '';
    const pair = new WebSocketPair(), [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id: crypto.randomUUID().slice(0, 8), email, name: '', voice: false, s: null, posAt: 0, chatAt: 0, ready: false });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, data) {
    if (typeof data !== 'string' || data.length > MAX_MSG) return;
    let m; try { m = JSON.parse(data); } catch { return; }
    const a = ws.deserializeAttachment(); if (!a) return;
    const now = Date.now();
    switch (m.t) {
      case 'hello': {
        a.name = cleanName(m.name) || cleanName(a.email.split('@')[0].split(/[._+-]/)[0]) || 'Guest';
        a.voice = false; a.ready = true; ws.serializeAttachment(a);
        const peers = this.others(ws).filter(o => o.a.ready).map(o => pub(o.a));
        send(ws, { t: 'welcome', id: a.id, name: a.name, peers, chat: this.history });
        this.broadcast(ws, { t: 'join', ...pub(a) });
        break;
      }
      case 'name': {
        const n = cleanName(m.name); if (!n || !a.ready) return;
        a.name = n; ws.serializeAttachment(a); this.broadcast(null, { t: 'name', id: a.id, name: n });
        break;
      }
      case 'pos': {
        if (!a.ready || now - a.posAt < POS_MS) return;
        const s = cleanState(m); if (!s) return;
        a.s = s; a.posAt = now; ws.serializeAttachment(a);
        this.broadcast(ws, { t: 'pos', id: a.id, ...s });
        break;
      }
      case 'chat': {
        if (!a.ready || now - a.chatAt < CHAT_MS) return;
        const text = String(m.text || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, CHAT_LEN);
        if (!text) return;
        a.chatAt = now; ws.serializeAttachment(a);
        const msg = { t: 'chat', id: a.id, name: a.name, text, at: now };
        this.history.push(msg); if (this.history.length > HISTORY) this.history.shift();
        this.broadcast(null, msg);
        break;
      }
      case 'voice': {
        if (!a.ready) return;
        a.voice = !!m.on; ws.serializeAttachment(a); this.broadcast(ws, { t: 'voice', id: a.id, on: a.voice });
        break;
      }
      case 'rtc': {      // WebRTC offer / answer / ICE candidate, passed to one person only
        if (!a.ready || typeof m.to !== 'string') return;
        const to = this.others(ws).find(o => o.a.id === m.to); if (!to) return;
        send(to.ws, { t: 'rtc', from: a.id, data: m.data });
        break;
      }
      case 'ping': send(ws, { t: 'pong', at: m.at }); break;
    }
  }

  async webSocketClose(ws) { this.leave(ws); }
  async webSocketError(ws) { this.leave(ws); }
  leave(ws) {
    const a = ws.deserializeAttachment(); if (!a || !a.ready) return;
    a.ready = false; try { ws.serializeAttachment(a); } catch {}
    this.broadcast(ws, { t: 'leave', id: a.id });
  }
  others(ws) {
    return this.ctx.getWebSockets().filter(w => w !== ws).map(w => ({ ws: w, a: w.deserializeAttachment() })).filter(o => o.a);
  }
  broadcast(except, msg) {
    const s = JSON.stringify(msg);
    for (const w of this.ctx.getWebSockets()) {
      if (w === except) continue;
      const a = w.deserializeAttachment(); if (!a || !a.ready) continue;
      try { w.send(s); } catch {}
    }
  }
}

function send(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch {} }
function pub(a) { return { id: a.id, name: a.name, voice: a.voice, s: a.s }; }
function cleanName(n) { return String(n || '').replace(/[^\p{L}\p{N} ._'-]/gu, '').trim().slice(0, 24); }
function cleanState(m) {          // position on the Earth-centred grid (metres), heading, speed, mode
  const p = Array.isArray(m.p) && m.p.length === 3 ? m.p.map(Number) : null;
  if (!p || p.some(v => !Number.isFinite(v))) return null;
  const r = Math.hypot(...p); if (r < 6.2e6 || r > 6.5e6) return null;
  return { p: p.map(v => Math.round(v*100)/100), y: +(+m.y || 0).toFixed(3), v: Math.min(50, Math.max(0, +m.v || 0)), m: m.m === 'walk' ? 'walk' : 'fly' };
}

// ---- who is this? (Cloudflare Access sign-in token) --------------------------------------------------------
let certs = null, certsAt = 0;
async function identity(req, env, url) {
  if (env.DEV_INSECURE === '1') return { email: url.searchParams.get('dev') || 'dev@example.com' };
  const tok = req.headers.get('Cf-Access-Jwt-Assertion') || (req.headers.get('Cookie') || '').match(/CF_Authorization=([^;]+)/)?.[1];
  if (!tok) return null;
  try {
    const [h, p, sig] = tok.split('.');
    const head = JSON.parse(b64text(h)), body = JSON.parse(b64text(p));
    if (head.alg !== 'RS256' || !body.email || body.exp * 1000 < Date.now()) return null;
    if (env.TEAM && body.iss !== env.TEAM) return null;
    if (env.ACCESS_AUD && ![].concat(body.aud).includes(env.ACCESS_AUD)) return null;
    if (!certs || Date.now() - certsAt > 3600e3) {
      certs = (await (await fetch(env.TEAM + '/cdn-cgi/access/certs')).json()).keys; certsAt = Date.now();
    }
    const jwk = certs.find(k => k.kid === head.kid); if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64bytes(sig), new TextEncoder().encode(h + '.' + p));
    return ok ? { email: String(body.email).toLowerCase() } : null;
  } catch { return null; }
}
function b64bytes(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
function b64text(s) { return new TextDecoder().decode(b64bytes(s)); }
