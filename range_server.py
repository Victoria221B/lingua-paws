import http.server
import socketserver
import os
import re

class RangeHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            super().do_GET()
            return
        
        file_size = os.path.getsize(path)
        range_header = self.headers.get('Range')
        
        if range_header:
            m = re.match(r'bytes=(\d+)-(\d*)', range_header)
            if m:
                start = int(m.group(1))
                end = int(m.group(2)) if m.group(2) else file_size - 1
                end = min(end, file_size - 1)
                
                self.send_response(206)
                self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
                self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Content-Length', str(end - start + 1))
            else:
                self.send_response(200)
                self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Content-Length', str(file_size))
                start, end = 0, file_size - 1
        else:
            self.send_response(200)
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Content-Length', str(file_size))
            start, end = 0, file_size - 1
        
        # MIME
        if path.endswith('.mp4'):
            self.send_header('Content-Type', 'video/mp4')
        elif path.endswith('.css'):
            self.send_header('Content-Type', 'text/css')
        elif path.endswith('.js'):
            self.send_header('Content-Type', 'application/javascript')
        elif path.endswith('.html'):
            self.send_header('Content-Type', 'text/html')
        
        self.end_headers()
        
        with open(path, 'rb') as f:
            f.seek(start)
            remaining = end - start + 1
            while remaining > 0:
                chunk = f.read(min(65536, remaining))
                if not chunk:
                    break
                self.wfile.write(chunk)
                remaining -= len(chunk)
    
    def log_message(self, format, *args):
        print(f"[{args[0]}] {args[1]} {args[2]} {args[3] if len(args)>3 else ''}")

PORT = 3000
with socketserver.TCPServer(("", PORT), RangeHandler) as httpd:
    print(f"Range-capable server on http://localhost:{PORT}")
    httpd.serve_forever()
