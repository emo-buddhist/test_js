const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
  const file = req.url === '/' ? '/index.html' : req.url;
  fs.readFile('./public' + file, (err, data) => {
    res.writeHead(err ? 404 : 200);
    res.end(err ? 'Not found' : data);
  });
}).listen(4040);