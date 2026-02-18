const Anthropic = require("@anthropic-ai/sdk");

if (!process.env.CLAUDE_API_KEY) {
  throw new Error("CLAUDE_API_KEY missing in .env");
}

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

module.exports = anthropic;
