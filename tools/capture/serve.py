"""Serve the Strata capture workstation on loopback and serialize GPU builds."""
import argparse
from functools import partial
import fcntl
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import shutil
import signal
import subprocess
import sys
import threading
from urllib.parse import parse_qs, unquote, urlsplit
from uuid import uuid4

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))
from build_site import APP

JOBS = ROOT / ".capture-jobs"
LIMIT = 512 * 1024**2
slot = threading.Lock()


def save(job, state, message):
    temp = job / "state.tmp"
    temp.write_text(json.dumps(dict(scene=job.name, state=state, message=message)))
    temp.replace(job / "state.json")


def cleanup(job):
    shutil.rmtree(job / "input", ignore_errors=True)


def build(job, video, credit, detail):
    try:
        save(job, "processing", "Extracting frames and reconstructing camera poses, textures and geometry.")
        command = [sys.executable, str(ROOT / "tools/capture/build.py"), str(video),
                   job.name, "--detail", detail, "--source", credit, "--upload-limits"]
        with (job / "build.log").open("w") as log:
            process = subprocess.Popen(command, stdout=log, stderr=log, start_new_session=True)
            try:
                code = process.wait(timeout=3600)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid, signal.SIGKILL)
                process.wait()
                raise ValueError("Reconstruction exceeded one hour. Try a shorter take.")
        if code:
            with (job / "build.log").open("rb") as log:
                log.seek(max(0, log.seek(0, 2) - 8192))
                tail = log.read().decode(errors="replace").splitlines()
            detail = next((s.split("error: ",1)[-1] for s in reversed(tail)
                           if "build.py: error:" in s or s.startswith("ValueError:")), "")
            raise ValueError(detail or "Reconstruction failed. Check footage overlap and the workstation build log.")
        save(job, "ready", "Reconstruction passed the camera and texture checks.")
    except Exception as error:
        save(job, "failed", str(error))
    finally:
        cleanup(job)
        slot.release()


class Handler(SimpleHTTPRequestHandler):
    def json(self, status, value):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def allowed_host(self):
        port = self.server.server_port
        return self.headers.get("Host") in (f"127.0.0.1:{port}", f"localhost:{port}")

    def readable(self):
        if not self.allowed_host():
            return False
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            return True
        if not path.is_relative_to(ROOT):
            return False
        if path.is_dir() and path in (ROOT / "opengeoworld", ROOT / "opengeoworld/world"):
            path = path / "index.html"
        rel = path.relative_to(ROOT)
        return (path.is_file() and all(not p.startswith(".") for p in rel.parts)
                and (str(rel) in APP or rel.parts[0] in {"vendor", "captures", "data", "opengeoworld"})
                and rel.parts[:2] != ("data", "refs"))

    def do_HEAD(self):
        if self.readable():
            return super().do_HEAD()
        self.send_error(404)

    def do_GET(self):
        path = urlsplit(self.path).path
        if self.allowed_host() and path == "/api/captures":
            scenes = sorted(p.parent.name for p in (ROOT / "captures").glob("*/scene.json")
                            if re.fullmatch(r"[a-z0-9][a-z0-9-]{0,63}", p.parent.name))
            return self.json(200, {"version": 1, "scenes": scenes})
        if self.allowed_host() and re.fullmatch(r"/api/captures/take-[0-9a-f]{32}", path):
            state = JOBS / path.rsplit("/", 1)[1] / "state.json"
            if state.is_file():
                return self.json(200, json.loads(state.read_text()))
        if self.readable():
            return super().do_GET()
        self.send_error(404)

    def do_POST(self):
        url = urlsplit(self.path)
        if url.path != "/api/captures":
            return self.json(404, {"message": "Unknown endpoint."})
        if (not self.allowed_host() or self.headers.get("Origin") != "http://" + self.headers["Host"]
                or self.headers.get("X-Strata-Upload") != "1"):
            return self.json(403, {"message": "Open the workstation in this browser first."})
        query = parse_qs(url.query)
        name = query.get("name", [""])[0]
        credit = query.get("source", [""])[0].strip()
        detail = query.get("detail", ["medium"])[0]
        if (not name or len(name)>180 or Path(name).name != name or name.startswith(".")
                or Path(name).suffix.lower() not in {".mp4",".mov",".webm",".m4v"}
                or not 1 <= len(credit) <= 300 or detail not in {"preview","medium"}):
            return self.json(400, {"message": "Choose a supported video and enter its source credit."})
        length = self.headers.get("Content-Length", "")
        if not length.isdecimal() or not 0 < int(length) <= LIMIT:
            return self.json(413, {"message": "Choose a nonempty video up to 512 MiB."})
        if not slot.acquire(blocking=False):
            return self.json(409, {"message": "The workstation is processing another take. Try again when it finishes."})
        job = JOBS / ("take-" + uuid4().hex)
        try:
            folder = job / "input"
            folder.mkdir(parents=True)
            video = folder / name
            self.connection.settimeout(60)
            remaining = int(length)
            with video.open("xb") as stream:
                while remaining:
                    data = self.rfile.read(min(1024**2, remaining))
                    if not data:
                        raise ValueError("The upload ended early.")
                    stream.write(data)
                    remaining -= len(data)
            save(job, "queued", "Upload received.")
            threading.Thread(target=build, args=(job, video, credit, detail)).start()
        except Exception:
            cleanup(job)
            slot.release()
            return self.json(400, {"message": "Upload incomplete. Please select the file again."})
        self.json(202, {"scene": job.name})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8015)
    args = parser.parse_args()
    JOBS.mkdir(mode=0o700, exist_ok=True)
    with (JOBS / "worker.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            parser.error("A capture workstation is already running.")
        with ThreadingHTTPServer(("127.0.0.1", args.port), partial(Handler, directory=str(ROOT))) as server:
            for job in JOBS.glob("take-*"):
                state = job / "state.json"
                if not state.exists() or json.loads(state.read_text())["state"] in {"processing","queued"}:
                    ready = (ROOT / "captures" / job.name / "scene.json").is_file()
                    save(job, "ready" if ready else "failed", "Reconstructed." if ready else "Interrupted. Upload the take again.")
                    cleanup(job)
            print(f"Open http://127.0.0.1:{server.server_port}/capture.html", flush=True)
            server.serve_forever()


if __name__ == "__main__":
    main()
