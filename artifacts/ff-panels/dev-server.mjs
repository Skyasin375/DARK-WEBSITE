import { createServer } from "vite";

process.on("exit", (code) => {
  console.error("[dev-server] process exiting with code:", code, new Error().stack);
});

process.on("uncaughtException", (err) => {
  console.error("[dev-server] uncaughtException:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("[dev-server] unhandledRejection:", reason);
  process.exit(1);
});

process.on("SIGTERM", () => {
  console.error("[dev-server] received SIGTERM");
  process.exit(0);
});

process.on("SIGINT", () => {
  console.error("[dev-server] received SIGINT");
  process.exit(0);
});

// Prevent stdin EOF from closing process
process.stdin.resume();
process.stdin.on("end", () => {
  console.error("[dev-server] stdin EOF — ignoring");
});

console.log("[dev-server] starting vite programmatic server...");

const port = Number(process.env.PORT || 22814);
const base = process.env.BASE_PATH || "/";

const server = await createServer({
  configFile: new URL("./vite.config.ts", import.meta.url).pathname,
  server: { port, host: "0.0.0.0" },
  base,
});

await server.listen();
server.printUrls();

console.log("[dev-server] vite server listening, keeping process alive");

// Keep alive
const keepAlive = setInterval(() => {
  // no-op
}, 30000);

// keepAlive.ref() is the default — keeps event loop alive
