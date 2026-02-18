const { generateEmbedding } = require("./embeddingService");
const { queryEmbedding } = require("./vectorService");
const model = require("../config/gemini");

const SIMILARITY_THRESHOLD = process.env.SIMILARITY_THRESHOLD || 0.75;

async function answerQuestion(question) {
  try {
    const questionEmbedding = await generateEmbedding(question);
    if (!questionEmbedding) throw new Error("Failed to generate embedding");

    const matches = await queryEmbedding(questionEmbedding);

    if (!matches.length || matches[0].score < SIMILARITY_THRESHOLD) {
      return { answer: "Information not found in uploaded documents.", sources: [] };
    }

    const context = matches.map(m => m.metadata.text).join("\n\n");

    const prompt = `
You are a document assistant.
Answer ONLY using the provided context.
If not found, say: "Information not found in uploaded documents."

Context:
${context}

Question:
${question}
`;

    const result = await model.generateContent(prompt);

    return {
      answer: result.response.text(),
      sources: matches.map(m => m.metadata.text)
    };
  } catch (err) {
    console.error("RAG answer error:", err);
    return { answer: "Unable to answer due to system error.", sources: [] };
  }
}

module.exports = { answerQuestion };
