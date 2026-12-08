#!/usr/bin/env python3
"""Eutopia4D: tiny local server for the novel-view render page.

Usage: python3 tools/splat/render_server.py ROOT OUT_DIR [PORT=8016]
Serves ROOT read-only over http://127.0.0.1:PORT, lists finished renders at /list, and saves each PNG the
page POSTs to /save?name=NAME into OUT_DIR. Only listens on 127.0.0.1."""
import http.server
import json
import os
import re
import sys
import urllib.parse

ROOT, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
PORT = int(sys.argv[3]) if len(sys.argv) > 3 else 8016
os.makedirs(OUT, exist_ok=True)


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def do_GET(self):
        if self.path.startswith('/list'):
            names = sorted(os.path.splitext(n)[0] for n in os.listdir(OUT) if n.endswith('.png'))
            body = json.dumps(names).encode()
            self.send_response(200); self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        name = urllib.parse.parse_qs(u.query).get('name', [''])[0]
        if u.path != '/save' or not re.fullmatch(r'[A-Za-z0-9_\-]{1,64}', name):
            self.send_error(400); return
        n = int(self.headers.get('Content-Length', 0))
        data = self.rfile.read(n)
        with open(os.path.join(OUT, name + '.png'), 'wb') as f:
            f.write(data)
        self.send_response(204); self.end_headers()


http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
