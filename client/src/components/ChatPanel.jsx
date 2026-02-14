import axios from "axios";
import { useState } from "react";

const ChatPanel = ({ setResult, onStartRequest }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatingStep, setGeneratingStep] = useState(null); // 'planning', 'generating', 'complete'
  const [error, setError] = useState(null);

  const send = async () => {
    if (!message.trim()) {
      setError("Please enter a description");
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratingStep("planning");
    if (onStartRequest) onStartRequest();

    try {
      setGeneratingStep("generating");
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const res = await axios.post(`${apiUrl}/api/agent`, {
        userIntent: message
      });

      if (res.data.success) {
        setGeneratingStep("complete");
        setResult(res.data.data);
        setMessage("");

        setTimeout(() => {
          setGeneratingStep(null);
        }, 2000);
      } else {
        setError(res.data.error || "Failed to generate UI");
        setGeneratingStep(null);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "Connection error. Is the server running?";
      setError(errorMsg);
      setGeneratingStep(null);
      console.error("❌ API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      send();
    }
  };

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <h2>✨ AI UI Generator</h2>
        <p>Describe the UI you want to create</p>
      </div>

      {error && <div className="error-message">⚠️ {error}</div>}

      {generatingStep && (
        <div className="status-message">
          {generatingStep === "planning" && (
            <>
              <div className="spinner-small"></div>
              <span>Planning your UI...</span>
            </>
          )}
          {generatingStep === "generating" && (
            <>
              <div className="spinner-small"></div>
              <span>Generating code...</span>
            </>
          )}
          {generatingStep === "complete" && (
            <>
              <span className="status-success">✓ UI Ready!</span>
            </>
          )}
        </div>
      )}

      <textarea
        className="chat-textarea"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="E.g., Create a login form with email and password fields"
        disabled={loading}
      />

      <button
        className="btn-primary"
        onClick={send}
        disabled={loading}
      >
        {loading ? `${generatingStep === "planning" ? "Planning" : "Generating"}...` : "Generate UI"}
      </button>

      <div className="chat-hints">
        <h3>💡 Tips:</h3>
        <ul>
          <li>Be specific about what you want</li>
          <li>Describe colors, layout, and functionality</li>
          <li>Press Ctrl+Enter to generate</li>
          <li>Generated UIs appear in the Live Preview</li>
        </ul>
      </div>
    </div>
  );
};

export default ChatPanel;
