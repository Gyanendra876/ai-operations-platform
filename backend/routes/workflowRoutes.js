const express = require("express");
const { handleWorkflow } = require("../controllers/workflowController");

const router = express.Router();

// POST /api/workflow
router.post("/", handleWorkflow);

module.exports = router;
