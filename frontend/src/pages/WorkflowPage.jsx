import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function WorkflowPage() {
  const [ticket, setTicket] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleWorkflow = async () => {
    if (!ticket.trim()) return alert("Enter support ticket text");

    try {
      setLoading(true);
      const res = await API.post("/workflow", { ticket });
      setResult(res.data);
    } catch (error) {
      console.error(error);
      alert("Workflow automation failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", backgroundColor: "#f4f6f8", padding: "40px 20px" }}>
      <Navbar />

      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h1 style={{ textAlign: "center", fontSize: "2rem", color: "#4f46e5", marginBottom: "40px" }}>🤖 AI Workflow Automation</h1>

        {/* Ticket Input Card */}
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
            value={ticket}
            onChange={(e) => setTicket(e.target.value)}
            placeholder="Enter support ticket..."
            style={{ width: "100%", height: "140px", padding: "15px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "1rem" }}
          />

          <button
            onClick={handleWorkflow}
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
            {loading ? "Processing..." : "Run Automation"}
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <div
            style={{
              backgroundColor: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              transition: "transform 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3 style={{ color: "#4f46e5", marginBottom: "15px" }}>Classification:</h3>
            <pre style={{ color: "#555", lineHeight: "1.6" }}>{result.classification}</pre>

            <h3 style={{ color: "#4f46e5", marginTop: "25px", marginBottom: "15px" }}>Generated Solution:</h3>
            <pre style={{ color: "#555", lineHeight: "1.6" }}>{result.solution}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default WorkflowPage;
