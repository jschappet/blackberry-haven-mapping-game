import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const host = "127.0.0.1";
const port = Number(process.env.PORT ?? "8000");
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error("PORT must be a whole number between 0 and 65535.");
  process.exit(1);
}

const files = new Map([
  ["/prototype/", ["./prototype/index.html", "text/html"]],
  ["/prototype/index.html", ["./prototype/index.html", "text/html"]],
  ["/prototype/walk.js", ["./prototype/walk.js", "text/javascript"]],
  ["/prototype/view.js", ["./prototype/view.js", "text/javascript"]],
  ["/data/garden.json", ["./data/garden.json", "application/json"]],
]);

const server = createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  const pathname = req.url.split("?", 1)[0];
  if (pathname === "/" || pathname === "/prototype") {
    res.writeHead(302, { Location: "/prototype/" }).end();
    return;
  }

  const file = files.get(pathname);
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  const [path, type] = file;
  try {
    const body = await readFile(new URL(path, import.meta.url));
    res.writeHead(200, { "Content-Type": type + "; charset=utf-8", "Content-Length": body.length });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }).end("Could not load the prototype file.");
  }
});

server.on("error", error => {
  console.error(error.code === "EADDRINUSE"
    ? "Port already in use. Stop the other server or try PORT=8001 node server.mjs."
    : error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log("Blackberry Haven: http://" + host + ":" + server.address().port + "/prototype/");
});
