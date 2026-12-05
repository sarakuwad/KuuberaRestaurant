"""
Kuubera Pure Veg - Local Development Server
Serves the website locally at http://localhost:8000
"""

import http.server
import socketserver
import os

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # Support SPA direct URLs (/about, /menu, /lawns, /gallery, /reviews, /contact, /book)
        clean_path = self.path.split("?", 1)[0].split("#", 1)[0]
        fs_path = os.path.join(DIRECTORY, clean_path.lstrip("/"))
        if clean_path != "/" and not os.path.exists(fs_path) and "." not in os.path.basename(clean_path):
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        # Provide a clean JSON response for /api/enquiry when testing locally via server.py
        clean_path = self.path.split("?", 1)[0]
        if clean_path == "/api/enquiry":
            import json
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length).decode("utf-8", errors="ignore") if length else "{}"
            try:
                body = json.loads(raw)
            except Exception:
                body = {}
            payload = {
                "ok": False,
                "status": "not_configured",
                "message": "Local preview server does not host WhatsApp Cloud API credentials. Deploy on Vercel with environment variables configured, or send your enquiry directly on WhatsApp (+91 90281 67333).",
                "primaryWhatsAppUrl": "https://wa.me/919028167333"
            }
            data = json.dumps(payload).encode("utf-8")
            self.send_response(503)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        self.send_error(405, "Method Not Allowed")

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def run_server():
    os.chdir(DIRECTORY)
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("==================================================")
        print("  KUUBERA PURE VEG — LOCAL SERVER RUNNING")
        print(f"  URL: http://localhost:{PORT}")
        print(f"  Serving Directory: {DIRECTORY}")
        print("  Brand: KUUBERA – Where Every Meal Becomes a Royal Experience.")
        print("==================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")

if __name__ == '__main__':
    run_server()
