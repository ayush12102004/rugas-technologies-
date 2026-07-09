const Queue = require("../models/Queue");
const Token = require("../models/Token");
const tokenService = require("../services/token.service");

// Shared guard: confirms the queue exists AND belongs to the logged-in manager.
// Used before every token mutation so one manager can never touch another's queue.
async function assertOwnsQueue(queueId, managerId) {
  const queue = await Queue.findOne({ _id: queueId, manager: managerId });
  if (!queue) throw Object.assign(new Error("Queue not found"), { status: 404 });
  return queue;
}

// Same guard, but starting from a token instead of a queue id.
async function assertOwnsTokenQueue(tokenId, managerId) {
  const token = await Token.findById(tokenId);
  if (!token) throw Object.assign(new Error("Token not found"), { status: 404 });
  await assertOwnsQueue(token.queue, managerId);
  return token;
}

// POST /api/queues/:queueId/tokens
async function addToken(req, res, next) {
  try {
    const { queueId } = req.params;
    const { label } = req.body;
    if (!label) return res.status(400).json({ message: "label is required" });

    await assertOwnsQueue(queueId, req.user.id);
    const token = await tokenService.addToken(queueId, label);
    res.status(201).json(token);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tokens/:id/move  body: { direction: "up" | "down" }
async function moveToken(req, res, next) {
  try {
    const { direction } = req.body;
    if (!["up", "down"].includes(direction)) {
      return res.status(400).json({ message: "direction must be 'up' or 'down'" });
    }

    await assertOwnsTokenQueue(req.params.id, req.user.id);
    const token = await tokenService.moveToken(req.params.id, direction);
    res.json(token);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tokens/:id/serve
async function serveToken(req, res, next) {
  try {
    await assertOwnsTokenQueue(req.params.id, req.user.id);
    const token = await tokenService.serveToken(req.params.id);
    res.json(token);
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tokens/:id/cancel
async function cancelToken(req, res, next) {
  try {
    await assertOwnsTokenQueue(req.params.id, req.user.id);
    const token = await tokenService.cancelToken(req.params.id);
    res.json(token);
  } catch (err) {
    next(err);
  }
}

module.exports = { addToken, moveToken, serveToken, cancelToken };
