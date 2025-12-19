const http = require("http");
const getUsers = require("./modules/users");

const PORT = 3000;
const HOST = "127.0.0.1";

const server = http.createServer((request, response) => {
  if (request.url === "/users") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.write(getUsers());
    response.end();
    return;
  }

  response.writeHead(200, { "Content-Type": "text/plain" });
  response.write("Hello World!");
  response.end();
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен по адресу http://${HOST}:${PORT}`);
});
