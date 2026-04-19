const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  try {
    const msg = fs.readFileSync('/app/build_msg.txt', 'utf8');
    res.end('Build Msg: ' + msg.trim() + '\n');
  } catch (err) {
    res.end('Error reading build_msg.txt\n');
  }
});
server.listen(3000, () => {
  console.log('Server running on port 3000');
});
