const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const loggerMiddleware = require("../middlewares/loggerMiddleware");

router.get('/stats',loggerMiddleware, dashboardController.getStats);

module.exports = router;
