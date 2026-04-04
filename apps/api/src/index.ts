import { serve } from "@hono/node-server";
import { APP_NAME } from "@labor-city/shared";
import { Hono } from "hono";
import { env } from "./env.js";
import { requestLogger } from "./middleware/logger.js";
import { healthRoutes } from "./routes/health.js";

const app = new Hono();

app.use("*", requestLogger);

app.get("/", (c) => c.json({ name: APP_NAME, status: "ok" }));
app.route("/health", healthRoutes);

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`${APP_NAME} API listening on http://localhost:${info.port}`);
});

export { app };
