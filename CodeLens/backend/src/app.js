const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const apiRouter = require("./routes/api");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.NODE_ENV === "production" ? process.env.CLIENT_URL : true,
    })
  );
  app.use(express.json({ limit: "1mb" }));

  // Plain /health for uptime checks / load balancers, and /api/health for
  // the frontend's API client convenience — both point at the same handler.
  app.get("/health", (_req, res) => res.json({ status: "ok", app: "CodeLens" }));
  app.use("/api", apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
