const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const apiKeyRoutes = require("./routes/apiKeyRoutes");
const utilityRoutes = require("./routes/utilityRoutes");
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

//Routes 
app.get("/", (req, res) => {
    res.send("🚀 API Provider Platform Running");
});

app.use("/api/v1/keys", apiKeyRoutes);
app.use("/api/v1/utils", utilityRoutes);

module.exports = app;
