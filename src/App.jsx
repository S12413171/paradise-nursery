import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      <div className="landing-overlay"></div>

      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <p>
          Bring nature home with beautiful and healthy houseplants.
        </p>

        <a href="/plants" className="get-started-btn">
          Get Started
        </a>
      </div>
    </div>
  );
}

export default App;