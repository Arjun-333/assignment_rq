const http = require('http');
let healthy = true;
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    if (healthy) {
      res.writeHead(200); res.end('OK');
    } else {
      res.writeHead(500); res.end('FAIL');
    }
  } else if (req.url === '/break') {
    healthy = false; res.writeHead(200); res.end('Broken');
  } else {
    res.writeHead(200); res.end('Alive');
  }
});
server.listen(3000);
