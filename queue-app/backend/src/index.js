const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const queueRoutes = require("./routes/queue.routes");
const tokenRoutes = require("./routes/token.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// Health check - useful for confirming deploy worked
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/queues", queueRoutes);
app.use("/api", tokenRoutes); // token.routes defines full paths like /queues/:queueId/tokens and /tokens/:id/move
app.use("/api/analytics", analyticsRoutes);

app.use(errorHandler); // must be registered LAST, after all routes

module.exports = app;
