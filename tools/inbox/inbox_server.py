#!/usr/bin/env python3
"""Eutopia4D inbox: receives captures from the Eutopia Capture phone app over the home Wi-Fi.

    python3 tools/inbox/inbox_server.py [--port 8016]

The phone sends photos one by one into captures-in/<capture>/, then asks for the pipeline to run
(Eutopia-Capture.command, headless) and follows its progress. Every request must carry the pairing code
(header X-Eutopia-Code), shown here at start-up and kept in .inbox-code. Accepted, only into captures-in/:
JPEG photos (40 MB each), walk-and-film videos .mp4/.mov (4 GB each, streamed to disk) and the app's
track.json (GPS along the walk, 2 MB). One pipeline runs at a time."""
import argparse
import hmac
import json
import os
import re
import secrets
import shutil
import socket
import subprocess
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[2]
INBOX = ROOT / 'captures-in'
CODE_FILE = ROOT / '.inbox-code'
NAME = re.compile(r'^[a-z0-9][a-z0-9-]{0,63}$')
FILE = re.compile(r'^[A-Za-z0-9_.-]{1,80}\.(jpe?g|mp4|mov|json)$', re.I)
LIMIT = {'jpg': 40*1024*1024, 'jpeg': 40*1024*1024, 'mp4': 4*1024**3, 'mov': 4*1024**3, 'json': 2*1024*1024}
RUN = {'proc': None, 'capture': None}
LOCK = threading.Lock()
STAGES = ['0/5', '1/5', '2/5', '3/5', '4/5', '5/5']
PLAIN = {'0/5': 'Picking the sharpest frames from your video', '1/5': 'Checking the photos', '2/5': 'Finding where each photo was taken',
         '3/5': 'Placing it on the map', '4/5': 'Training the 3D model on the Mac (this is the long part)',
         '5/5': 'Cleaning and compressing'}


def pairing_code():
    if CODE_FILE.exists():
        return CODE_FILE.read_text().strip()
    code = '%06d' % secrets.randbelow(10**6)
    CODE_FILE.write_text(code); os.chmod(CODE_FILE, 0o600)
    return code


def lan_address():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1)); return s.getsockname()[0]
    except OSError:
        return '127.0.0.1'
    finally:
        s.close()


def status(capture):
    log = ROOT / '.splat' / capture / 'pipeline.log'
    running = RUN['proc'] is not None and RUN['proc'].poll() is None and RUN['capture'] == capture
    if not log.exists():
        folder = INBOX / capture
        photos = len(list(folder.glob('*.jp*g'))) if folder.is_dir() else 0
        videos = len([v for v in folder.iterdir() if v.suffix.lower() in ('.mp4', '.mov')]) if folder.is_dir() else 0
        what = '%d video%s' % (videos, '' if videos == 1 else 's') if videos else '%d photos' % photos
        return {'stage': 0, 'message': 'Waiting to start · %s on the Mac' % what, 'done': False, 'error': False}
    text = log.read_text(errors='replace')
    if ': start (' in text:                      # only the latest run counts
        text = text[text.rfind(': start ('):]
    if '!!!!' in text:
        line = [l for l in text.splitlines() if l.startswith('!!!!')][-1]
        return {'stage': -1, 'message': line.strip('! '), 'done': False, 'error': True}
    if ': DONE' in text:
        ver = [l for l in text.splitlines() if l.startswith('VERSION')]
        return {'stage': 5, 'message': 'On the map ✓ ' + (ver[-1].split(':', 1)[0].replace('VERSION ', '') if ver else ''),
                'done': True, 'error': False}
    seen = [i for i, s in enumerate(STAGES) if (' ' + s + ':') in text]
    stage = max(seen) if seen else -1                # 0 = frames from video, 1..5 = the usual steps
    msg = PLAIN[STAGES[stage]] if stage >= 0 else 'Starting'
    if not running and stage >= 0:
        msg += ' (stopped — start again to continue)'
    return {'stage': max(stage, 0), 'message': '%s · step %d of 5' % (msg, max(stage, 1)), 'done': False, 'error': False}


class Handler(BaseHTTPRequestHandler):
    server_version = 'EutopiaInbox/1'

    def reply(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json'); self.send_header('Content-Length', str(len(body)))
        self.end_headers(); self.wfile.write(body)

    def authorised(self):
        given = self.headers.get('X-Eutopia-Code', '')
        if hmac.compare_digest(given.encode(), self.server.code.encode()):
            return True
        self.reply(403, {'message': 'Wrong pairing code'}); return False

    def query(self):
        u = urlsplit(self.path)
        return u.path, {k: v[0] for k, v in parse_qs(u.query).items()}

    def capture_name(self, q):
        name = q.get('capture', '')
        if not NAME.match(name):
            self.reply(400, {'message': 'Bad capture name'}); return None
        return name

    def do_GET(self):
        path, q = self.query()
        if not self.authorised():
            return
        if path == '/hello':
            return self.reply(200, {'name': 'Eutopia4D', 'inbox': str(INBOX.name)})
        if path == '/status':
            name = self.capture_name(q)
            if name:
                self.reply(200, status(name))
            return
        self.reply(404, {'message': 'Not found'})

    def do_PUT(self):
        path, q = self.query()
        if not self.authorised():
            return
        if path != '/upload':
            return self.reply(404, {'message': 'Not found'})
        name = self.capture_name(q)
        if not name:
            return
        fname = q.get('file', '')
        size = int(self.headers.get('Content-Length', '0') or 0)
        kind = fname.rsplit('.', 1)[-1].lower() if FILE.match(fname) else ''
        if not kind or not 0 < size <= LIMIT[kind] or (kind == 'json' and fname != 'track.json'):
            return self.reply(400, {'message': 'Only photos (JPEG, 40 MB), videos (MP4/MOV, 4 GB) and track.json'})
        if shutil.disk_usage(ROOT).free < size + 2*1024**3:
            return self.reply(507, {'message': 'Not enough free space on the Mac'})
        folder = INBOX / name; folder.mkdir(parents=True, exist_ok=True)
        tmp = folder / ('.' + fname + '.part'); left = size; head = b''
        try:
            with open(tmp, 'wb') as out:                 # streamed: a 2 GB video never sits in memory
                while left:
                    chunk = self.rfile.read(min(1 << 20, left))
                    if not chunk:
                        raise ConnectionError('upload cut off')
                    if len(head) < 16:
                        head += chunk[:16]
                    out.write(chunk); left -= len(chunk)
            ok = {'jpg': head.startswith(b'\xff\xd8'), 'jpeg': head.startswith(b'\xff\xd8'),
                  'mp4': head[4:8] == b'ftyp', 'mov': head[4:8] in (b'ftyp', b'moov', b'wide', b'mdat')}.get(kind)
            if kind == 'json':
                json.loads(tmp.read_text()); ok = True
            if not ok:
                tmp.unlink(); return self.reply(400, {'message': 'That file is not what its name says'})
            tmp.replace(folder / fname)
        except (ConnectionError, ValueError, OSError) as e:
            tmp.unlink(missing_ok=True); return self.reply(400, {'message': 'Upload failed: %s' % e})
        self.reply(200, {'ok': True, 'photos': len(list(folder.glob('*.jp*g'))),
                         'videos': len([v for v in folder.iterdir() if v.suffix.lower() in ('.mp4', '.mov')])})

    def do_POST(self):
        path, q = self.query()
        if not self.authorised():
            return
        if path != '/start':
            return self.reply(404, {'message': 'Not found'})
        name = self.capture_name(q)
        if not name:
            return
        if not (INBOX / name).is_dir():
            return self.reply(404, {'message': 'Nothing uploaded for this capture yet'})
        steps = '7000' if q.get('quality') == 'preview' else '30000'
        with LOCK:
            if RUN['proc'] is not None and RUN['proc'].poll() is None:
                if RUN['capture'] == name:
                    return self.reply(200, {'ok': True, 'message': 'Already running'})
                return self.reply(409, {'message': 'The Mac is busy with ' + RUN['capture'] + '; try again later'})
            env = dict(os.environ, NONINTERACTIVE='1', CAPTURE=name, STEPS=steps)
            log = open(ROOT / '.splat' / ('inbox-' + name + '.log'), 'ab')
            RUN['proc'] = subprocess.Popen(['/bin/bash', str(ROOT / 'Eutopia-Capture.command')], cwd=ROOT, env=env,
                                           stdout=log, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL)
            RUN['capture'] = name
        self.reply(200, {'ok': True, 'message': 'Started (%s)' % ('preview, about 30 minutes' if steps == '7000' else 'full quality, about 2 hours')})

    def log_message(self, fmt, *args):
        print('%s %s' % (self.address_string(), fmt % args), flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--port', type=int, default=8016)
    args = ap.parse_args()
    INBOX.mkdir(exist_ok=True); (ROOT / '.splat').mkdir(exist_ok=True)
    srv = ThreadingHTTPServer(('0.0.0.0', args.port), Handler)
    srv.code = pairing_code()
    print('Eutopia4D inbox for the phone app\n  Mac address: %s   pairing code: %s' % (lan_address(), srv.code), flush=True)
    srv.serve_forever()


if __name__ == '__main__':
    main()
