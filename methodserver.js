const http = require('http');
const server = http.createServer((req, res) => {

  const method = req.method;

  res.writeHead(200, { 'Content-Type': 'text/plain' });

  res.end(`HTTP Method used: ${method}`);
});

server.listen(8000, () => {
  console.log('Server running at http://localhost:8000/');
});
