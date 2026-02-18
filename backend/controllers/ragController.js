const { answerQuestion } = require("../services/ragService");

async function askQuestion(req, res) {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: "Question is required" });

    const result = await answerQuestion(question);
    res.json(result);
  } catch (error) {
    console.error("Ask question error:", error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = { askQuestion };
