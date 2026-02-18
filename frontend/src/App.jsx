import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import UploadPage from "./pages/UploadPage";
import WorkflowPage from "./pages/WorkflowPage";
import AgentPage from "./pages/AgentPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ChatPage" element={<ChatPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/workflow" element={<WorkflowPage />} />
        <Route path="/agent" element={<AgentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
