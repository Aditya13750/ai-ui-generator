import { useState, useEffect } from "react";
import axios from "axios";

export default function Sidebar({ history = [], onSelectItem, onToggleSidebar }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localHistory, setLocalHistory] = useState(history);

  useEffect(() => {
    setLocalHistory(history);
  }, [history]);

  const toggleSidebar = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    if (onToggleSidebar) onToggleSidebar(newState);
  };

  const handleSelectItem = (item) => {
    if (onSelectItem && typeof onSelectItem === 'function') {
      onSelectItem(item);
    }
  };

  const deleteVersion = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Delete this version?")) return;

    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const res = await axios.delete(`${apiUrl}/api/history/${id}`);
      if (res.data.success) {
        setLocalHistory(localHistory.filter(h => h._id !== id));
      }
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  return (
    <div className={`sidebar ${isExpanded ? "expanded" : "collapsed"}`}>
      <div className="sidebar-header">
        <button
          className="hamburger-menu"
          onClick={toggleSidebar}
          title={isExpanded ? "Hide history" : "Show history"}
          aria-label="Toggle sidebar"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        {isExpanded && <h4>📋 History</h4>}
      </div>

      {isExpanded && (
        <div className="sidebar-content">
          {localHistory && localHistory.length > 0 ? (
            <div className="history-entries">
              {localHistory.map((item, index) => (
                <div
                  key={item._id || index}
                  className="history-entry"
                  onClick={() => handleSelectItem(item)}
                  title={item.userIntent}
                >
                  <div className="entry-number">{index + 1}</div>
                  <div className="entry-info">
                    <p className="entry-text">{item.userIntent}</p>
                    <small className="entry-date">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <button
                    className="entry-delete"
                    onClick={(e) => deleteVersion(item._id, e)}
                    title="Delete this version"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="history-empty">
              <p>No history yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
