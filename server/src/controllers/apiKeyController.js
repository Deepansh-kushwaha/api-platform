const ApiKey = require("../models/ApiKey");
const generateApiKey = require("../utils/generateApiKey");

exports.createApiKey = async (req, res) => {
  try {
    const newKey = generateApiKey();

    const apiKey = new ApiKey({ key: newKey });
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
