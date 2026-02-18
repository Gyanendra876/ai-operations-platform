const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");

// Xenova transformers for embeddings
const { pipeline } = require("@xenova/transformers");

// --- Global state ---
let pdfText = "";
let vectorDB = []; // { text: chunk, embedding: [...] }
let embeddingPipeline;

// --- Initialize embedding pipeline ---
async function initEmbeddingPipeline() {
  embeddingPipeline = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2"); 
  // note: "feature-extraction" is the correct supported task
}
initEmbeddingPipeline();

// --- Multer config ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// --- Helper functions ---
function splitText(text, chunkSize = 500) {
  const words = text.split(/\s+/);
  const chunks = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }
  return chunks;
}

// Flatten nested arrays safely
function flattenArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.flat(Infinity).map(Number);
}

// Cosine similarity
function cosineSimilarity(a, b) {
  const flatA = flattenArray(a);
  const flatB = flattenArray(b);

  if (flatA.length !== flatB.length || flatA.length === 0) return 0;

  const dot = flatA.reduce((sum, val, i) => sum + val * flatB[i], 0);
  const magA = Math.sqrt(flatA.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(flatB.reduce((sum, val) => sum + val * val, 0));

  return dot / (magA * magB);
}

// --- Routes ---

// Upload PDF and generate embeddings
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const dataBuffer = fs.readFileSync(req.file.path);
    const data = await pdfParse(dataBuffer);
    pdfText = data.text;

    const chunks = splitText(pdfText);
    vectorDB = [];

    for (const chunk of chunks) {
      const embeddingRaw = await embeddingPipeline(chunk);
      const embedding = flattenArray(embeddingRaw); // flatten before storing
      vectorDB.push({ text: chunk, embedding });
    }

    res.json({ message: "PDF uploaded and embeddings stored successfully." });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ error: "Failed to process PDF" });
  }
});

// Ask question
router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!pdfText) return res.json({ answer: "Please upload a PDF first." });

    const questionEmbeddingRaw = await embeddingPipeline(question);
    const questionEmbedding = flattenArray(questionEmbeddingRaw);

    const topChunks = vectorDB
      .map(c => ({
        text: c.text,
        score: cosineSimilarity(c.embedding, questionEmbedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const context = topChunks.map(c => c.text).join("\n---\n");

    // Return top context + question (can be fed to a local GPT or other LLM)
    const prompt = `
You are a helpful assistant.
Answer the question ONLY using the provided document content.
If the answer is not found, say "Answer not found in document."

CONTEXT:
${context}

QUESTION:
${question}
`;
    res.json({ answer: prompt }); // Replace this with LLM call if needed
  } catch (error) {
    console.error("Ask Error:", error);
    res.status(500).json({ error: "Failed to answer question" });
  }
});

module.exports = router;
