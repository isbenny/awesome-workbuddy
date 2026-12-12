"""Serve only the bundled studio on a loopback address, without proxying Ollama."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

class Studio(BaseHTTPRequestHandler):
    page = Path(__file__).with_name('index.html').read_bytes()

    def do_GET(self):
        if self.headers.get('Host') != f'127.0.0.1:{self.server.server_port}':
            self.send_error(403)
            return
        if self.path.partition('?')[0] not in ('/', '/index.html'):
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(self.page)))
        self.send_header('X-Frame-Options', 'DENY')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(self.page)

if __name__ == '__main__':
    try:
        server = ThreadingHTTPServer(('127.0.0.1', 48629), Studio)
    except OSError:
        server = ThreadingHTTPServer(('127.0.0.1', 0), Studio)
    with server:
        link = f'http://127.0.0.1:{server.server_port}/#builder'
        print(f'工作台搭建师 {link}\n按 Ctrl+C 退出。', flush=True)
        webbrowser.open(link)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
