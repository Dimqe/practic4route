const http = require('http');

const PORT = process.argv[2];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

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

  if (req.method === 'GET' && url.pathname === '/echo') {
    const msg = url.searchParams.get("msg") || "";
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(msg);
    return;
  }

  if (req.method === 'GET' && url.pathname === '/sum') {
    const aParam = url.searchParams.get('a');
    const bParam = url.searchParams.get('b');
    const a = Number(aParam);
    const b = Number(bParam);

    if (aParam === null || bParam === null || Number.isNaN(a) || Number.isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "Invalid numbers" }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum: a + b }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT);