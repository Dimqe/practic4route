const http = require('http');

const PORT = process.argv[2];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (req.method === 'GET' && url.pathname === '/echo') {
    const msg = url.searchParams.get("msg") || "";

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);
    return;
  }

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
    return;
  }

  if (req.method === 'GET' && url.pathname === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(PORT);