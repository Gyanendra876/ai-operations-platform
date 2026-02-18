const axios = require("axios");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY missing in .env");
}

// Classify ticket using Gemini API
async function classifyTicket(ticket) {
  if (!ticket || ticket.trim() === "") return "general";

  const payload = {
    contents: [
      {
        parts: [
          {
            text: `
You are a support ticket classifier. Only respond with one word: billing, technical, or general.

Ticket:
${ticket}`
          }
        ]
      }
    ]
  };

  try {
    const res = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      payload,
      { headers: { "Content-Type": "application/json" } }
    );

    const text = res.data?.candidates?.[0]?.content?.parts?.[0]?.text || "general";
    const classification = text.trim().toLowerCase();

    if (["billing", "technical", "general"].includes(classification)) return classification;

    return "general";
  } catch (err) {
    console.error("Gemini API error:", err.response?.data || err.message);
    return "general"; // fallback
  }
}

// Priority assignment
function assignPriority(ticket) {
  const lower = ticket.toLowerCase();
  if (lower.includes("urgent") || lower.includes("immediately")) return "High";
  if (ticket.length > 200) return "Medium";
  return "Low";
}

// Team assignment
function assignTeam(category) {
  if (category.includes("billing")) return "Finance Team";
  if (category.includes("technical")) return "Tech Support Team";
  return "Customer Success Team";
}

// Full workflow
async function automateSupportWorkflow(ticket) {
  const category = await classifyTicket(ticket);
  const priority = assignPriority(ticket);
  const assignedTeam = assignTeam(category);

  return {
    classification: category,
    solution: `Assigned to ${assignedTeam} with ${priority} priority`,
  };
}

module.exports = { automateSupportWorkflow };
