const model = require("../config/gemini");

async function generateEmbedding(text) {
  try {
    const result = await model.embedContent({
      content: { parts: [{ text }] }
    });
    return result.embedding.values;
  } catch (err) {
    console.error("Embedding generation failed:", err);
    return null;
  }
}

module.exports = { generateEmbedding };
