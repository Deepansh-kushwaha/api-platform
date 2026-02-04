const UsageLog = require("../models/UsageLog");
const ApiKey = require("../models/ApiKey");

exports.getMyStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const userKeys = await ApiKey.find({ owner: userId }).select("key");

    const keyList = userKeys.map(k => k.key);

    const totalRequests = await UsageLog.countDocuments({
      apiKey: { $in: keyList }
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const requestsToday = await UsageLog.countDocuments({
      apiKey: { $in: keyList },
      createdAt: { $gte: today }
    });

    const topEndpoints = await UsageLog.aggregate([
      { $match: { apiKey: { $in: keyList } } },
      { $group: { _id: "$endpoint", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const uniqueUsers = await UsageLog.distinct("ipAddress", {
      apiKey: { $in: keyList }
    });

    res.json({
      totalRequests,
      requestsToday,
      topEndpoints,
      uniqueUsers: uniqueUsers.length
    });

  } catch (error) {
    console.log("🔥 DASHBOARD ERROR:", error); 
    res.status(500).json({ error: "Failed to load stats" });
  }
};
