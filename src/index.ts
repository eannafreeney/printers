import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { createRouter } from "hono-fsr";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = new Hono();

app.use("/client/*", serveStatic({ root: "./src" }));
app.use("/node_modules/*", serveStatic({ root: "./" }));
app.use("/uploads/*", serveStatic({ root: "./" }));

await createRouter(app, {
  root: path.join(__dirname, "routes"),
});

const port = Number(process.env.PORT ?? 3000);

serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`Server running on http://localhost:${info.port}`);
  }
);
