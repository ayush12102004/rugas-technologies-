const mongoose = require("mongoose");
const Token = require("../models/Token");

async function getQueueAnalytics(queueId) {
  const queueObjectId = new mongoose.Types.ObjectId(queueId);

  // Average wait time (in minutes) for served tokens
  const waitTimeResult = await Token.aggregate([
    { $match: { queue: queueObjectId, status: "SERVED", servedAt: { $ne: null } } },
    {
      $project: {
        waitMinutes: { $divide: [{ $subtract: ["$servedAt", "$createdAt"] }, 60000] },
      },
    },
    { $group: { _id: null, avgWaitMinutes: { $avg: "$waitMinutes" }, count: { $sum: 1 } } },
  ]);

  const avgWaitMinutes = waitTimeResult.length ? Math.round(waitTimeResult[0].avgWaitMinutes * 10) / 10 : 0;
  const servedCount = waitTimeResult.length ? waitTimeResult[0].count : 0;

  const cancelledCount = await Token.countDocuments({ queue: queueObjectId, status: "CANCELLED" });
  const waitingCount = await Token.countDocuments({ queue: queueObjectId, status: "WAITING" });

  // Queue length trend: how many tokens joined per day, last 14 days
  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  const dailyJoins = await Token.aggregate([
    { $match: { queue: queueObjectId, createdAt: { $gte: fourteenDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return {
    avgWaitMinutes,
    servedCount,
    cancelledCount,
    waitingCount,
    dailyJoins: dailyJoins.map((d) => ({ date: d._id, count: d.count })),
  };
}

module.exports = { getQueueAnalytics };
