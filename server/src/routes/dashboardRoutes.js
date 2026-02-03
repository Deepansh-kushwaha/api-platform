const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const loggerMiddleware = require("../middlewares/loggerMiddleware");
const authMiddleware = require("../middlewares/auth/authMiddleware");

router.get('/stats',authMiddleware,loggerMiddleware, dashboardController.getMyStats);

module.exports = router;
