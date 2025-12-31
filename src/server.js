const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'CoreHTTP running' }));
  }

  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200);
    return res.end('OK');
  }

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
