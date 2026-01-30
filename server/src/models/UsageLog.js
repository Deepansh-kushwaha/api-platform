const mongoose = require("mongoose");

const UsageLogSchema = new mongoose.Schema({
    apiKey:String,
    endpoint:String,
    method : String,
    ipAddress : String,
    timestamp : {
        type : Date,
        default : Date.now
    }
    
});

module.exports = mongoose.model("UsageLog", UsageLogSchema);