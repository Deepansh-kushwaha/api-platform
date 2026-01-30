const mongoose = require("mongoose");

const ApiKeySchema = new mongoose.Schema({
   key:{
    type: String,
    required: true,
    unique: true
   },
   owner:{
    type: String,
    required:true,
    default: "Deepansh"
   },
   dailyLimit:{
    type: Number,
    default: 1000
   },
   usageToday:{
    type: Number,
    default: 0
   },
   lastReset:{
    type: Date,
    default: Date.now
   }
});

module.exports = mongoose.model("ApiKey", ApiKeySchema);