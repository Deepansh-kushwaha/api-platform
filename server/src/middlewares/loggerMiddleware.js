const UsageLog = require("../models/UsageLog");
const crypto = require("crypto");
const SALT = process.env.IP_HASH_SALT || "mySecretSalt";
function hashIP(ip){
    return crypto.createHash("sha256").update(ip + SALT).digest("hex");
}
module.exports = async (req , res , next)=>{
    try{
        const key = req.headers["x-api-key"]?.trim();
        if(key){
            const rawIp = req.ip || req.connection.remoteAddress || "unknown";
            const hashedIp = hashIP(rawIp);
            await UsageLog.create({
                apiKey : key,
                endpoint : req.path,
                method : req.method,
                ipAddress : hashedIp,
            });
        }
        next();
    }
    catch(error){
        console.log("🔥 USAGE LOG ERROR:", error.message);
    }
}