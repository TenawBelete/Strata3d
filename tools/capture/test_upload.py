"""Exercise the HTTP upload and job recovery contract without a GPU."""
import http.client
import json
from pathlib import Path
import tempfile
import threading
import unittest
from unittest.mock import patch

import serve


class UploadTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.jobs = Path(directory.name)
        self.enterContext(patch.object(serve, "JOBS", self.jobs))
        self.server = serve.ThreadingHTTPServer(("127.0.0.1", 0), serve.Handler)
        self.addCleanup(self.server.server_close)
        thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        thread.start()
        self.addCleanup(self.server.shutdown)
        self.host = f"127.0.0.1:{self.server.server_port}"

    def request(self, method, path, body=None, origin=None):
        connection = http.client.HTTPConnection(self.host)
        try:
            connection.request(method, path, body, {"Origin": origin or "http://"+self.host, "X-Strata-Upload": "1"})
            reply = connection.getresponse()
            return reply.status, json.loads(reply.read())
        finally:
            connection.close()

    def test_upload_can_be_polled_after_navigation(self):
        complete = threading.Event()
        def worker(job, video, credit, detail):
            try:
                self.assertEqual((video.read_bytes(), credit, detail), (b"footage", "Creator", "preview"))
                serve.save(job, "ready", "Checked.")
            finally:
                serve.cleanup(job)
                serve.slot.release()
                complete.set()
        with patch.object(serve, "build", worker):
            status, job = self.request("POST", "/api/captures?name=test.mp4&source=Creator&detail=preview", b"footage")
            self.assertEqual(status, 202)
            self.assertTrue(complete.wait(2))
        status, state = self.request("GET", "/api/captures/"+job["scene"])
        self.assertEqual((status, state["state"]), (200, "ready"))
        self.assertFalse((self.jobs/job["scene"]/"input").exists())

    def test_invalid_busy_and_cross_origin_uploads(self):
        url = "/api/captures?name=test.mp4&source=Creator"
        self.assertEqual(self.request("POST", url, b"x", "https://elsewhere.invalid")[0], 403)
        self.assertEqual(self.request("POST", url, b"")[0], 413)
        self.assertEqual(self.request("POST", url.replace("test.mp4", "../video.mp4"), b"x")[0], 400)
        with serve.slot:
            self.assertEqual(self.request("POST", url, b"x")[0], 409)
        self.assertEqual(list(self.jobs.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
