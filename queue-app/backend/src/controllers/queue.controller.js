const Queue = require("../models/Queue");
const Token = require("../models/Token");

// GET /api/queues - list only the logged-in manager's queues
async function listQueues(req, res, next) {
  try {
    const queues = await Queue.find({ manager: req.user.id }).sort({ createdAt: -1 });
    res.json(queues);
  } catch (err) {
    next(err);
  }
}

// POST /api/queues - create a new queue owned by the logged-in manager
async function createQueue(req, res, next) {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "name is required" });

    const queue = await Queue.create({ name, manager: req.user.id });
    res.status(201).json(queue);
  } catch (err) {
    next(err);
  }
}

// GET /api/queues/:id - queue details + its currently WAITING tokens, ordered
async function getQueue(req, res, next) {
  try {
    const queue = await Queue.findOne({ _id: req.params.id, manager: req.user.id });
    if (!queue) return res.status(404).json({ message: "Queue not found" });

    const tokens = await Token.find({ queue: queue._id, status: "WAITING" }).sort({ position: 1 });
    res.json({ queue, tokens });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/queues/:id
async function deleteQueue(req, res, next) {
  try {
    const queue = await Queue.findOneAndDelete({ _id: req.params.id, manager: req.user.id });
    if (!queue) return res.status(404).json({ message: "Queue not found" });
    res.json({ message: "Queue deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = { listQueues, createQueue, getQueue, deleteQueue };
