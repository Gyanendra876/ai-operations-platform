const { automateSupportWorkflow } = require("../services/workflowService");

const handleWorkflow = async (req, res) => {
  try {
    const { ticket } = req.body;

    if (!ticket) {
      return res.status(400).json({ error: "Ticket text is required" });
    }

    const result = await automateSupportWorkflow(ticket);

    res.json(result);
  } catch (err) {
    console.error("Workflow error:", err);
    res.status(500).json({ error: "Workflow automation failed" });
  }
};

module.exports = { handleWorkflow };
