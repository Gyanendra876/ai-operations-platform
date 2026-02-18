import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) return alert("Select a file first");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await API.post("/rag/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Uploaded successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", padding: "40px", backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      <Navbar />

      <div style={{
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
      }}>
        <h2 style={{ color: "#333", marginBottom: "20px" }}>📁 Upload Document</h2>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", width: "100%" }}
        />

        <button
          onClick={uploadFile}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "background 0.3s"
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#3730a3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
}

export default UploadPage;
