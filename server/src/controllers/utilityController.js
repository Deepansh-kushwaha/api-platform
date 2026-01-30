const distanceService = require("../services/distanceService");

exports.getDistance = async (req, res)=>{
    const { lat1, lon1, lat2, lon2 } = req.query;
    if(!lat1 || !lon1 || !lat2 || !lon2){
        return res.status(400).json({ message: "Missing required parameters" });
    }

    try{
        const distance = await distanceService.getDistance(lat1, lon1, lat2, lon2);
        res.json({ distance });
    }catch(error){
        console.log("🔥 DISTANCE SERVICE ERROR:", error.message);
        console.log(error); // full error
        res.status(500).json({ error: "Distance calculation failed" });
    }

}