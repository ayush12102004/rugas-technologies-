const Queue = require("../models/Queue");
const analyticsService = require("../services/analytics.service");

// GET /api/analytics/:queueId
async function getAnalytics(req, res, next) {
  try {
    const queue = await Queue.findOne({ _id: req.params.queueId, manager: req.user.id });
    if (!queue) return res.status(404).json({ message: "Queue not found" });

    const data = await analyticsService.getQueueAnalytics(req.params.queueId);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAnalytics };
