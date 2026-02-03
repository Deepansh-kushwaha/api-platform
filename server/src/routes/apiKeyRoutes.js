const express = require("express");
const router = express.Router();
const apiKeyController = require("../controllers/apiKeyController");
const authMiddleware = require("../middlewares/auth/authMiddleware");

router.post("/generate-key",authMiddleware, apiKeyController.createApiKey);

module.exports = router;
