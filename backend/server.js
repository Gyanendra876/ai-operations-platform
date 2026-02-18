require("dotenv").config();
const express = require("express");
const cors = require("cors");
const agentRoutes = require("./routes/agentRoutes");
const ragRoutes = require("./routes/ragRoutes");
const workflowRoutes = require("./routes/workflowRoutes");


const app = express();

// ✅ Proper CORS setup for Vite frontend
const allowedOrigins = [
  "http://localhost:5173", // dev
  "https://your-frontend-domain.com" // production
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  })
);


// Middleware
app.use(express.json());

// Routes
app.use("/api/rag", ragRoutes);
app.use("/api/agent", agentRoutes);
app.use("/api/workflow", workflowRoutes);



app.get("/", (req, res) => {
  res.send("AI Operations Platform Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
