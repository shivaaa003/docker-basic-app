var http = require("http");

http.createServer(function (request, response) {
   response.writeHead(200, {'Content-Type': 'text/plain'});
   response.end('I go for mine i got to shine, sun is shinning high\n');
}).listen(8888);
