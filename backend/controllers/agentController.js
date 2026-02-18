const { runAgent } = require("../services/agentService");

const handleAgentQuery = async (req, res) => {
  try {
    const { userId, query } = req.body;

    if (!userId || !query) {
      return res.status(400).json({ error: "userId and query are required" });
    }

    const result = await runAgent(userId, query);

    res.json(result);
  } catch (err) {
    console.error("Agent error:", err);
    res.status(500).json({ error: "Agent workflow failed" });
  }
};

module.exports = { handleAgentQuery };
