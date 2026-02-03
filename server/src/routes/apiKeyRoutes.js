const express = require("express");
const router = express.Router();
const apiKeyController = require("../controllers/apiKeyController");
const authMiddleware = require("../middlewares/auth/authMiddleware");
const authMiddleware = require("../middlewares/auth/authMiddleware");

router.post("/generate-key",authMiddleware, apiKeyController.createApiKey);
router.get("/my-keys",authMiddleware, apiKeyController.myKeys);

module.exports = router;
