const http = require('http');

const PORT = process.argv[2];

if (!PORT) {
  console.error('Будь ласка, вкажіть порт як аргумент: node solution.js <port>');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    
    res.end('Welcome to Manual HTTP Router');
  } else {

    res.writeHead(404);
    res.end();
  }
});

2
server.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});