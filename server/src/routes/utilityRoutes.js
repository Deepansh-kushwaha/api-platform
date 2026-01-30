const express = require("express");
const router = express.Router();
const apiKeyMiddleware = require("../middlewares/apiKeyMiddleware");
const loggerMiddleware = require("../middlewares/loggerMiddleware");
const utilityController = require("../controllers/utilityController");

router.get("/distance", apiKeyMiddleware,loggerMiddleware, utilityController.getDistance);

module.exports = router;