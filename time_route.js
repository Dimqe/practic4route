const http = require('http');

const PORT = process.argv[2];

if (!PORT) {
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
    
  } else if (method === 'GET' && url === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    const responseData = {
      now: new Date().toISOString()
    };
    
    res.end(JSON.stringify(responseData));
    
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT);