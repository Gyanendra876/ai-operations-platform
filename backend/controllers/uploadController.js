const pdf = require("pdf-parse");
const { chunkText } = require("../services/chunkService");
const { generateEmbedding } = require("../services/embeddingService");
const { storeEmbedding } = require("../services/vectorService");

async function uploadDocument(req, res) {
  try {
    const fileBuffer = req.file.buffer;
    const data = await pdf(fileBuffer);
    const text = data.text;

    const chunks = chunkText(text);

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i]);
      if (!embedding) continue;

      await storeEmbedding(
        `doc-${Date.now()}-${i}`,
        embedding,
        { text: chunks[i] }
      );
    }

    res.json({ message: "Document processed successfully" });
  } catch (error) {
    console.error("Document upload error:", error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = { uploadDocument };
