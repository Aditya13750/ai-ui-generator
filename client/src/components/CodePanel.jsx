import { useState } from "react";

const CodePanel = ({ result }) => {
  const [copied, setCopied] = useState(false);

  if (!result) {
    return (
      <div className="code-panel">
        <div className="code-header">
          <h3>Generated Code</h3>
        </div>
        <div className="empty-state">
          <p>Code will appear here</p>
        </div>
      </div>
    );
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-panel">
      <div className="code-header">
        <h3>Generated Code</h3>
        <button className="btn-copy" onClick={copyToClipboard} title="Copy code">
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="code-block"><code>{result.code}</code></pre>
      {result.explanation && (
        <div className="explanation">
          <h4>About This UI</h4>
          <p>{result.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default CodePanel;
