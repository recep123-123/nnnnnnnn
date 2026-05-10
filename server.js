import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const port = process.env.PORT || 5173;
const server = http.createServer((req, res) => {
  let file = req.url === '/' ? 'index.html' : req.url.slice(1);
  const full = path.join(process.cwd(), file);
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': file.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain' });
    res.end(data);
  });
});
server.listen(port, () => console.log(`Open http://localhost:${port}`));
