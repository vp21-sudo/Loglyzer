import { Hono } from "hono";
import { cors } from "hono/cors";
const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.use("/logs/*", cors());

app.get("/logs/data", async (c) => {
  const logFile = Bun.file("logs/test.log");
  return c.json({ logs: await logFile.text() });
});

export default {
  fetch: app.fetch,
  port: process.env.PORT || 3000,
};
