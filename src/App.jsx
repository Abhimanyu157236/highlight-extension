import { useEffect, useState } from "react";
import "./popup.css"

function App() {
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    loadHighlights();
  }, []);

  const loadHighlights = () => {
    chrome.storage.local.get(["highlights"], (result) => {
      setHighlights(result.highlights || []);
    });
  };

  const deleteHighlight = (index) => {
    chrome.storage.local.get(["highlights"], (result) => {
      let highlights = result.highlights || [];
      highlights.splice(index, 1);

      chrome.storage.local.set({ highlights }, () => {
        loadHighlights();
      });
    });
  };

  return (
    <div className="container">
      <div className="title">Saved Highlights</div>

      {highlights.length === 0 ? (
        <p>No highlights yet</p>
      ) : (
        highlights.map((text, index) => (
          <div className="highlight-card" key={index}>
            <div className="highlight-text">{text}</div>
            <button
              className="delete-btn"
              onClick={() => deleteHighlight(index)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;