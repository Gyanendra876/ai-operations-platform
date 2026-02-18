const express = require("express");
const { handleAgentQuery } = require("../controllers/agentController");

const router = express.Router();

router.post("/", handleAgentQuery);

module.exports = router;
