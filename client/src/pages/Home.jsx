import React, { useState, useEffect } from "react";
import ChatPanel from "../components/ChatPanel";
import PreviewPanel from "../components/PreviewPanel";
import CodePanel from "../components/CodePanel";
import Sidebar from "../ui-library/Sidebar";
import axios from "axios";

const Home = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  const fetchHistory = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const res = await axios.get(`${apiUrl}/api/history`);
      if (res.data.success) {
        setHistory(res.data.data || []);
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSetResult = (res) => {
    if (res && typeof res === 'object') {
      setResult(res);
      setLoading(false);
      fetchHistory();
    }
  };

  const handleStartLoading = () => {
    setLoading(true);
  };

  const handleSelectHistory = (item) => {
    if (item) {
      setResult({
        plan: item.plan,
        code: item.code,
        explanation: item.explanation
      });
    }
  };

  const handleToggleSidebar = (isExpanded) => {
    setSidebarExpanded(isExpanded);
  };

  return (
    <div className={`layout ${sidebarExpanded ? 'sidebar-expanded' : ''}`}>
      <Sidebar
        history={history}
        onSelectItem={handleSelectHistory}
        onToggleSidebar={handleToggleSidebar}
      />
      <ChatPanel className="chat-panel" setResult={handleSetResult} onStartRequest={handleStartLoading} />
      <CodePanel className="code-panel" result={result} />
      <PreviewPanel className="preview-panel" result={result} loading={loading} />
    </div>
  );
};

export default Home;
