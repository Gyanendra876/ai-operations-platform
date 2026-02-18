import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function AgentPage() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAgent = async () => {
    if (!input.trim()) return alert("Enter input");

    try {
      setLoading(true);
      const res = await API.post("/agent", { input });
      setResponse(res.data);
    } catch (error) {
      console.error(error);
      alert("Agent failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#f4f6f8", padding: "40px 20px" }}>
      <Navbar />

      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", fontSize: "2rem", color: "#4f46e5", marginBottom: "40px" }}>🧠 AI Agent System(Comming Soon)</h1>

        {/* Input Card */}
        <div
          style={{
            backgroundColor: "#fff",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            marginBottom: "30px",
            transition: "transform 0.3s"
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything or request automation..."
            style={{ width: "100%", height: "140px", padding: "15px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "1rem" }}
          />

          <button
            onClick={handleAgent}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              backgroundColor: "#10b981",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "background 0.3s"
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#059669")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#10b981")}
          >
            {loading ? "Thinking..." : "Run Agent"}
          </button>
        </div>

        {/* Response Card */}
        {response && (
          <div
            style={{
              backgroundColor: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              transition: "transform 0.3s"
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3 style={{ color: "#4f46e5", marginBottom: "15px" }}>Agent Response:</h3>
            <pre style={{ color: "#555", lineHeight: "1.6", whiteSpace: "pre-wrap" }}>
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default AgentPage;
