import { useMemo } from "react";

const PreviewPanel = ({ result, loading }) => {
  const iframeContent = useMemo(() => {
    if (!result?.code) {
      return `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <style>
            body { margin: 0; padding: 20px; font-family: system-ui; background: #f5f5f5; display: flex; align-items: center; justify-content: center; height: 100vh; }
            .empty-text { color: #999; text-align: center; }
          </style>
        </head>
        <body>
          <p class="empty-text">Preview will appear here...</p>
        </body>
        </html>
      `;
    }

    let jsxCode = result.code.trim();

    if (jsxCode.startsWith('```')) {
      jsxCode = jsxCode.replace(/^```jsx?\s*/g, '').replace(/```\s*$/g, '');
    }

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
        <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
        <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: system-ui, -apple-system, sans-serif; background: #f5f5f5; padding: 20px; }
          #root { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin: auto; max-width: 100%; }
          .preview-error { color: #dc2626; font-family: monospace; white-space: pre-wrap; padding: 15px; background: #fee; border: 2px solid #fcc; border-radius: 4px; }
          .preview-error h4 { margin-top: 0; color: #991b1b; }
        </style>
      </head>
      <body>
        <div id="root"></div>
        <script type="text/babel">
          (function() {
            try {
              const { useState, useEffect, useCallback, useRef } = React;
              
              window.React = React;
              window.ReactDOM = ReactDOM;
              

            const Button = ({ label, onClick, variant = "primary", disabled = false, type = "button" }) => (
              <button className={\`btn btn-\${variant}\`} onClick={onClick} disabled={disabled} type={type}>
                {safeRender(label)}
              </button>
            );

            const Card = ({ title, children, className = "" }) => (
              <div className={\`card \${className}\`}>
                {title && <h3 className="card-title">{safeRender(title)}</h3>}
                <div className="card-body">{children}</div>
              </div>
            );

            // Helper to safely render content
            const safeRender = (content) => {
              if (content === null || content === undefined) return "";
              if (typeof content === "string" || typeof content === "number") return content;
              if (React.isValidElement(content)) return content;
              if (typeof content === "object") {
                return content.label || content.value || content.name || JSON.stringify(content);
              }
              return String(content);
            };

            const Input = ({ label, type = "text", placeholder, value, onChange }) => (
              <div className="input-group">
                {label && <label className="input-label">{safeRender(label)}</label>}
                <input 
                  className="input" 
                  type={type} 
                  placeholder={placeholder} 
                  value={typeof value === 'object' ? (value.value || '') : value} 
                  onChange={onChange} 
                />
              </div>
            );

            const Navbar = ({ title, links = [] }) => (
              <nav className="navbar">
                <div className="navbar-brand">{safeRender(title)}</div>
                <div className="navbar-links">
                  {links.map((link, i) => (
                    <a 
                      key={i} 
                      href={link.href || "#"} 
                      onClick={(e) => {
                        if (link.onClick) {
                          e.preventDefault();
                          link.onClick(e);
                        }
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      {safeRender(link.label)}
                    </a>
                  ))}
                </div>
              </nav>
            );

            const Modal = ({ isOpen, title, onClose, children, actions }) => {
              if (!isOpen) return null;
              return (
                <div className="modal-overlay" onClick={onClose}>
                  <div className="modal" onClick={e => e.stopPropagation()}>
                    <div className="modal-header">
                      <h3 className="modal-title">{safeRender(title)}</h3>
                      <button className="btn btn-secondary" onClick={onClose}>✕</button>
                    </div>
                    <div className="modal-content">{children}</div>
                    {actions && <div className="modal-footer">{actions}</div>}
                  </div>
                </div>
              );
            };

            const Table = ({ columns = [], data = [] }) => (
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>{(Array.isArray(columns) ? columns : []).map((col, i) => <th key={i}>{safeRender(col)}</th>)}</tr>
                  </thead>
                  <tbody>
                    {(Array.isArray(data) ? data : []).map((row, i) => (
                      <tr key={i}>{(Array.isArray(row) ? row : []).map((cell, j) => <td key={j}>{safeRender(cell)}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );


            const styles = \`
              /* ==============================
                 Custom Logic Components
                 ============================== */
              
              /* Button Component */
              .btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 0.5rem 1rem;
                font-weight: 500;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                border: 1px solid transparent;
                background-color: #6366f1;
                color: white;
                font-size: 0.9rem;
              }
              
              .btn:hover:not(:disabled) {
                background-color: #4f46e5;
                transform: translateY(-1px);
              }
              
              .btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
              }
              
              .btn-secondary {
                background-color: #f1f5f9;
                color: #334155;
                border-color: #cbd5e1;
              }
              
              .btn-secondary:hover:not(:disabled) {
                background-color: #cbd5e1;
              }

              .btn-sm {
                font-size: 0.8rem;
                padding: 4px 8px;
              }
              
              .btn-danger {
                background-color: #ef4444;
                color: white;
              }
              
              .btn-danger:hover:not(:disabled) {
                opacity: 0.9;
              }
              
              /* Card Component */
              .card {
                background-color: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                padding: 1.5rem;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                margin-bottom: 1rem;
              }
              
              .card-title {
                font-size: 1.25rem;
                font-weight: 600;
                color: #0f172a;
                margin-bottom: 1rem;
              }
              
              /* Input Component */
              .input-group {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                margin-bottom: 1rem;
              }
              
              .input-label {
                font-size: 0.875rem;
                font-weight: 500;
                color: #64748b;
              }
              
              .input {
                width: 100%;
                padding: 0.75rem 1rem;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                background-color: #ffffff;
                color: #0f172a;
                transition: border-color 0.2s;
              }
              
              .input:focus {
                outline: none;
                border-color: #6366f1;
                box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.1);
              }
              
              /* Navbar Component */
              .navbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 1rem 2rem;
                background-color: #ffffff;
                border-bottom: 1px solid #e2e8f0;
                margin-bottom: 1rem;
              }
              
              .navbar-brand {
                font-size: 1.5rem;
                font-weight: 700;
                color: #6366f1;
              }
              
              .navbar-links {
                display: flex;
                gap: 1rem;
              }
              
              /* Modal Component */
              .modal-overlay {
                position: fixed;
                inset: 0;
                background-color: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 50;
                backdrop-filter: blur(4px);
              }
              
              .modal {
                background-color: #ffffff;
                width: 90%;
                max-width: 500px;
                border-radius: 6px;
                box-shadow: 0 10px 15px rgba(0, 0, 0, 0.3);
                overflow: hidden;
                border: 1px solid #e2e8f0;
              }
              
              .modal-header {
                padding: 1rem 1.5rem;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
              }
              
              .modal-title {
                font-size: 1.25rem;
                font-weight: 600;
                margin: 0;
              }
              
              .modal-content {
                padding: 1.5rem;
              }
              
              .modal-footer {
                padding: 1rem 1.5rem;
                border-top: 1px solid #e2e8f0;
                display: flex;
                justify-content: flex-end;
                gap: 0.5rem;
              }
              
              /* Table Component */
              .table-container {
                overflow-x: auto;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                margin-bottom: 1rem;
              }
              
              .table {
                width: 100%;
                border-collapse: collapse;
                text-align: left;
              }
              
              .table th,
              .table td {
                padding: 0.75rem 1rem;
                border-bottom: 1px solid #e2e8f0;
              }
              
              .table th {
                background-color: #f1f5f9;
                font-weight: 600;
                color: #64748b;
              }
              
              .table tr:last-child td {
                border-bottom: none;
              }
              
              .table tr:hover {
                background-color: rgba(99, 102, 241, 0.05);
              }
            \`;

            // Error Boundary Component
            class ErrorBoundary extends React.Component {
              constructor(props) {
                super(props);
                this.state = { hasError: false, error: null, errorInfo: null };
              }

              static getDerivedStateFromError(error) {
                return { hasError: true };
              }

              componentDidCatch(error, errorInfo) {
                this.setState({ error, errorInfo });
                console.error("Preview Error Boundary catch:", error, errorInfo);
              }

              render() {
                if (this.state.hasError) {
                  return (
                    <div className="preview-error">
                      <h4>⚠️ Runtime Error</h4>
                      <p><strong>Message:</strong> {this.state.error?.message || 'Unknown error'}</p>
                      <details style={{ marginTop: '10px', whiteSpace: 'pre-wrap' }}>
                        <summary>Stack Trace</summary>
                        {this.state.errorInfo?.componentStack}
                      </details>
                    </div>
                  );
                }
                return this.props.children;
              }
            }

            // Inject styles
            const styleElement = document.createElement('style');
            styleElement.innerHTML = styles;
            document.head.appendChild(styleElement);

            ${jsxCode}
              
              if (typeof App === 'undefined') {
                throw new Error('App component is not defined. Please ensure your code exports a default App component.');
              }
              
              const root = ReactDOM.createRoot(document.getElementById('root'));
              root.render(
                React.createElement(ErrorBoundary, null, React.createElement(App))
              );
              
            } catch(error) {
              console.error('Preview Error:', error);
              const errorHTML = \`
                <div class="preview-error">
                  <h4>⚠️ Preview Error</h4>
                  <p><strong>Message:</strong> \${error.message || 'Unknown error'}</p>
                  <p><strong>Stack:</strong></p>
                  <pre>\${(error.stack || 'No stack trace available').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
                </div>
              \`;
              document.getElementById('root').innerHTML = errorHTML;
            }
          })();
        </script>
      </body>
      </html>
    `;
  }, [result?.code]);

  if (loading) {
    return (
      <div className="preview-panel">
        <div className="preview-header">
          <h3>🎨 Live Preview</h3>
          <span className="preview-status">Generating...</span>
        </div>
        <div className="preview-content">
          <div className="loading">
            <div className="spinner"></div>
            <p>Generating preview...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="preview-panel">
        <div className="preview-header">
          <h3>🎨 Live Preview</h3>
          <span className="preview-status idle">Ready</span>
        </div>
        <div className="preview-content">
          <div className="empty-state">
            <p>✨ Generate UI to see preview</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <h3>🎨 Live Preview</h3>
        <span className="preview-status success">Ready</span>
      </div>
      <div className="preview-content">
        <iframe
          className="preview-iframe"
          title="Live Preview"
          srcDoc={iframeContent}
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
};

export default PreviewPanel;
