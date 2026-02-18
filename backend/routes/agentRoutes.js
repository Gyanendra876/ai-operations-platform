const express = require("express");
const { handleAgentQuery } = require("../controllers/agentController");

const router = express.Router();

// POST /api/agent
router.post("/", handleAgentQuery);

module.exports = router;
