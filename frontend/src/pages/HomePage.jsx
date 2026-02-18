import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function HomePage() {
  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f4f6f8",
      minHeight: "100vh",
      paddingBottom: "50px"
    }}>
      <Navbar />

      {/* Hero Section */}
      <div style={{
        textAlign: "center",
        padding: "80px 20px 50px 20px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        borderRadius: "0 0 50% 50% / 0 0 10% 10%",
        marginBottom: "50px"
      }}>
        <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>Welcome to Your AI Dashboard</h1>
        <p style={{ fontSize: "1.2rem", marginTop: "15px", maxWidth: "600px", margin: "15px auto 0" }}>
          Explore AI-powered tools: RAG Knowledge Assistant, Workflow Automation, and Multi-turn AI Agent—all in one place.
        </p>
        <Link to="/ChatPage">
          <button style={{
            marginTop: "25px",
            padding: "15px 30px",
            backgroundColor: "#10b981",
            color: "#fff",
            fontSize: "1rem",
            fontWeight: "bold",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#059669"}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#10b981"}
          >
            Get Started
          </button>
        </Link>
      </div>

      {/* Cards Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        maxWidth: "1100px",
        margin: "0 auto 50px auto"
      }}>
        {/* Card 1: RAG Assistant */}
        <Link to="/ChatPage" style={{ textDecoration: "none" }}>
          <div style={{
            backgroundColor: "#fff",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "pointer"
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
          }}
          >
            <h2 style={{ fontSize: "1.5rem", color: "#4f46e5" }}>📚 RAG Assistant</h2>
            <p style={{ color: "#555", marginTop: "10px" }}>
              Upload documents and ask questions using our AI-powered knowledge assistant.
            </p>
          </div>
        </Link>

        {/* Card 2: Workflow Automation */}
        <Link to="/workflow" style={{ textDecoration: "none" }}>
          <div style={{
            backgroundColor: "#fff",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "pointer"
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
          }}
          >
            <h2 style={{ fontSize: "1.5rem", color: "#10b981" }}>🤖 Workflow Automation</h2>
            <p style={{ color: "#555", marginTop: "10px" }}>
              Automate support ticket processing, classification, and routing efficiently.
            </p>
          </div>
        </Link>

        {/* Card 3: AI Agent */}
        <Link to="/agent" style={{ textDecoration: "none" }}>
          <div style={{
            backgroundColor: "#fff",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "pointer"
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
          }}
          >
            <h2 style={{ fontSize: "1.5rem", color: "#f59e0b" }}>🧠 AI Agent</h2>
            <p style={{ color: "#555", marginTop: "10px" }}>
              Interact with a multi-turn AI agent that can use tools and remember context.
            </p>
          </div>
        </Link>
      </div>

      {/* Features / Benefits Section */}
      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", color: "#333", marginBottom: "20px" }}>Why Use Our Platform?</h2>
        <p style={{ color: "#555", marginBottom: "30px" }}>
          Our AI-powered tools streamline knowledge management, automate tasks, and provide intelligent assistance, all in one place.
        </p>
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px"
        }}>
          <div style={{
            backgroundColor: "#4f46e5",
            color: "#fff",
            padding: "20px",
            borderRadius: "12px",
            flex: "1 1 200px"
          }}>
            💡 Smart Knowledge Management
          </div>
          <div style={{
            backgroundColor: "#10b981",
            color: "#fff",
            padding: "20px",
            borderRadius: "12px",
            flex: "1 1 200px"
          }}>
            ⚡ Fast Workflow Automation
          </div>
          <div style={{
            backgroundColor: "#f59e0b",
            color: "#fff",
            padding: "20px",
            borderRadius: "12px",
            flex: "1 1 200px"
          }}>
            🧠 Multi-turn AI Assistance
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ marginTop: "50px", textAlign: "center", color: "#888" }}>
        <p>© 2026 AI Operations Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default HomePage;
