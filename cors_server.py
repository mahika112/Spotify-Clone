from http.server import HTTPServer, SimpleHTTPRequestHandler

class CORSRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')  # Allow any origin
        SimpleHTTPRequestHandler.end_headers(self)

if __name__ == '__main__':
    server_address = ('', 3000)  # Port 3000
    httpd = HTTPServer(server_address, CORSRequestHandler)
    print("Serving songs folder with CORS on port 3000")
    httpd.serve_forever()
