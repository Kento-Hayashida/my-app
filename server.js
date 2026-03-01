const http = require("node:http");
const url = require("node:url");
const { greet, add, subtract, multiply } = require("./index");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const { pathname, query } = url.parse(req.url, true);

  res.setHeader("Content-Type", "application/json");

  if (pathname === "/") {
    res.end(JSON.stringify({ message: "サーバー起動中！" }));

  } else if (pathname === "/greet") {
    const name = query.name || "名無し";
    res.end(JSON.stringify({ result: greet(name) }));

  } else if (pathname === "/add") {
    const result = add(Number(query.a), Number(query.b));
    res.end(JSON.stringify({ result }));

  } else if (pathname === "/subtract") {
    const result = subtract(Number(query.a), Number(query.b));
    res.end(JSON.stringify({ result }));

  } else if (pathname === "/multiply") {
    const result = multiply(Number(query.a), Number(query.b));
    res.end(JSON.stringify({ result }));

  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "見つかりません" }));
  }
});

server.listen(PORT, () => {
  console.log(`サーバー起動： http://localhost:${PORT}`);
});
