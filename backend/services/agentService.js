const axios = require("axios");

// Ensure Gemini API key
if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY missing in .env");
}

// In-memory context store (for simplicity)
const contextStore = {};

// Agent tools
const tools = {
  calculator: (input) => {
    try {
      // Simple safe eval
      const result = eval(input.replace(/[^-()\d/*+.]/g, ""));
      return `Calculator result: ${result}`;
    } catch (err) {
      return "Calculator error: invalid expression";
    }
  },
  echo: (input) => `Echo: ${input}`,
};

// Gemini API call
async function callGemini(prompt) {
  const payload = {
    contents: [
      {
        parts: [
          {
            text: prompt,
          },
        ],
      },
    ],
  };

  try {
    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      payload,
      { headers: { "Content-Type": "application/json" } }
    );

    const text =
      res.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return text.trim();
  } catch (err) {
    console.error("Gemini API error:", err.response?.data || err.message);
    return "I am unable to answer right now.";
  }
}

// Main agent workflow
async function runAgent(userId, userQuery) {
  // Initialize context for user if not exists
  if (!contextStore[userId]) contextStore[userId] = [];

  // Add user query to context
  contextStore[userId].push({ role: "user", content: userQuery });

  // Determine if any tool should be used
  let toolResponse = null;
  if (userQuery.toLowerCase().includes("calculate")) {
    const expression = userQuery.replace(/calculate/i, "").trim();
    toolResponse = tools.calculator(expression);
  } else if (userQuery.toLowerCase().includes("echo")) {
    const msg = userQuery.replace(/echo/i, "").trim();
    toolResponse = tools.echo(msg);
  }

  if (toolResponse) {
    contextStore[userId].push({ role: "tool", content: toolResponse });
    return {
      agentResponse: toolResponse,
      context: contextStore[userId],
    };
  }

  // Otherwise, call Gemini API using context
  const contextText = contextStore[userId]
    .map((c) => `${c.role}: ${c.content}`)
    .join("\n");

  const prompt = `You are an AI agent. Answer the user query reliably, 
consider previous context. Only provide helpful and truthful answers.

Context:
${contextText}

User question: ${userQuery}`;

  const agentResponse = await callGemini(prompt);

  // Add agent response to context
  contextStore[userId].push({ role: "agent", content: agentResponse });

  return {
    agentResponse,
    context: contextStore[userId],
  };
}

module.exports = { runAgent };
