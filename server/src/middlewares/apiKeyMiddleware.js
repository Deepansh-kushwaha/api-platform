const ApiKey = require("../models/ApiKey");

module.exports = async (req, res, next) => {
    const Key = req.headers["x-api-key"]?.trim();
    if (!Key) {
        return res.status(401).json({ message: "API key not found" });
    }
    const apiKey = await ApiKey.findOne({ key: Key });
    if (!apiKey){
        return res.status(401).json({ message: "Invalid API key" });
    }
    const today = new Date();
    const lastReset = new Date(apiKey.lastReset);   
    
    if(today.toDateString()!= lastReset.toDateString()){
        apiKey.usageToday = 0;
        apiKey.lastReset = today;
    }

    if(apiKey.usageToday >= apiKey.dailyLimit){
        return res.status(429).json({error:"Daily limit exceeded"})
    }

    apiKey.usageToday++;
    await apiKey.save();
    next();
}