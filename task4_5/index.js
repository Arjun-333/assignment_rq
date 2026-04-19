const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  let buildMsg = "Unknown";
  try {
    buildMsg = fs.readFileSync('/app/build_msg.txt', 'utf8').trim();
  } catch (err) {}
  
  const envMsg = process.env.MY_ENV || "Default ENV";
  res.end(`[ARG/Build Time]: ${buildMsg} | [ENV/Run Time]: ${envMsg}\n`);
});
server.listen(3000);
