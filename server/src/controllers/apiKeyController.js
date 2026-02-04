const ApiKey = require("../models/ApiKey");
const generateApiKey = require("../utils/generateApiKey");

exports.createApiKey = async (req, res) => {
  try {
    const userId = req.user.id;

    const newKey = generateApiKey();

    const apiKey = new ApiKey({ key: newKey , owner: userId ,dailyLimit: 1000,usageToday: 0 ,lastReset: Date.now()});
    await apiKey.save();

    res.json({
      message: "API Key generated",
      apiKey: newKey
    });
  } catch (error) {
    console.log("🔥 DB SAVE ERROR:", error.message);
    console.log(error); // full error
    res.status(500).json({ error: "Key generation failed" });
  }
};

exports.myKeys = async (req, res) => {
  try {
    const userId = req.user.id;
    const keys = await ApiKey.find({ owner: userId }).select("key usageToday dailyLimit createdAt");
    res.json({keys, 'total keys': keys.length});
  } catch (error) {
    res.status(500).json({ error: "Failed to load keys" });
  }
};
