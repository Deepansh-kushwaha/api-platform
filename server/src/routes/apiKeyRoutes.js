const express = require("express");
const router = express.Router();
const apiKeyController = require("../controllers/apiKeyController");

router.post("/generate-key", apiKeyController.createApiKey);

module.exports = router;
