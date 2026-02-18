import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px 30px",
        backgroundColor: "#4f46e5",
        borderRadius: "10px",
        marginBottom: "40px",
        color: "#fff",
        fontWeight: "bold",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}
    >
      <Link to="/ChatPage" style={{ color: "#fff", textDecoration: "none" }}>
        📚 RAG Assistant
      </Link>

      <Link to="/workflow" style={{ color: "#fff", textDecoration: "none" }}>
        🤖 Workflow
      </Link>

      <Link to="/agent" style={{ color: "#fff", textDecoration: "none" }}>
        🧠 Agent
      </Link>
    </nav>
  );
}

export default Navbar;
