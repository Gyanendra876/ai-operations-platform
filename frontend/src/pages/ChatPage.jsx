import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ChatPage() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const uploadFile = async () => {
    if (!file) return alert("Select a PDF first");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await API.post("/rag/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setUploaded(true);
      alert("PDF uploaded successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const askQuestion = async () => {
    if (!question) return alert("Type a question");
    if (!uploaded) return alert("Upload PDF first");

    try {
      setLoading(true);
      const res = await API.post("/rag/ask", { question });
      setResponse(res.data.answer);
    } catch (error) {
      console.error(error);
      setResponse("Error communicating with backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#f4f6f8", padding: "40px 20px" }}>
      <Navbar />

      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", fontSize: "2rem", color: "#4f46e5", marginBottom: "40px" }}>📚 RAG Knowledge Assistant</h1>

        {/* Upload Card */}
        <div style={{
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          marginBottom: "30px",
          transition: "transform 0.3s"
        }}
          onMouseOver={e => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
        >
          <h3 style={{ color: "#555", marginBottom: "15px" }}>Step 1: Upload PDF</h3>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ padding: "12px", borderRadius: "6px", border: "1px solid #ccc", width: "100%" }}
          />
          <button
            onClick={uploadFile}
            style={{
              marginTop: "15px",
              padding: "10px 25px",
              backgroundColor: "#4f46e5",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background 0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#3730a3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
          >
            {loading ? "Uploading..." : "Upload PDF"}
          </button>
        </div>

        {/* Ask Card */}
        <div style={{
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          transition: "transform 0.3s"
        }}
          onMouseOver={e => e.currentTarget.style.transform = "translateY(-5px)"}
          onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
        >
          <h3 style={{ color: "#555", marginBottom: "15px" }}>Step 2: Ask Question</h3>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask something about the PDF..."
            style={{ width: "100%", padding: "12px", borderRadius: "6px", border: "1px solid #ccc", marginBottom: "15px" }}
          />
          <button
            onClick={askQuestion}
            style={{
              padding: "10px 25px",
              backgroundColor: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background 0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#059669")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#10b981")}
          >
            Ask
          </button>

          {loading && <p style={{ marginTop: "15px", color: "#888" }}>Processing...</p>}

          {response && (
            <div style={{
              marginTop: "25px",
              backgroundColor: "#f9fafb",
              padding: "20px",
              borderRadius: "10px",
              borderLeft: "4px solid #4f46e5"
            }}>
              <h4 style={{ color: "#333", marginBottom: "10px" }}>Answer:</h4>
              <p style={{ color: "#555", lineHeight: "1.6" }}>{response}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
