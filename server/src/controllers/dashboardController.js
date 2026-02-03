
const UsageLog = require("../models/UsageLog");

exports.getStats = async (req, res) => {
  try {
    const totalRequests = await UsageLog.countDocuments();

    const today = new Date();
    today.setHours(0,0,0,0);

    const requestsToday = await UsageLog.countDocuments({
      createdAt: { $gte: today }
    });

    const topEndpoints = await UsageLog.aggregate([
      { $group: { _id: "$endpoint", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const uniqueUsers = await UsageLog.distinct("ipAddress");

    res.json({
      totalRequests,
      requestsToday,
      topEndpoints,
      uniqueUsers: uniqueUsers.length
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to load stats" });
  }
};
