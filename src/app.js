const http = require("http");
const getUsers = require("./modules/users");

const PORT = 3003;
const HOST = "127.0.0.1";

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${HOST}:${PORT}`);
  const searchParams = url.searchParams;

  const queryKeys = Array.from(searchParams.keys());

  if (queryKeys.length === 0) {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Hello, World!");
    return;
  }

  if (searchParams.has("hello")) {
    const name = searchParams.get("hello");

    if (name && name.trim() !== "") {
      response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(`Hello, ${name}.`);
    } else {
      response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Enter a name");
    }
    return;
  }

  if (searchParams.has("users") && queryKeys.length === 1) {
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
    });
    response.end(getUsers());
    return;
  }

  response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("");
});

server.listen(PORT, HOST, () => {
  console.log(`Сервер запущен по адресу http://${HOST}:${PORT}`);
});
