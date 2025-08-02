import React, { useState, useEffect } from "react";
import ResumeForm from "./components/ResumeForm";
import CoverLetterForm from "./components/CoverLetterForm";
import "./App.css";

const App = () => {
  const [selected, setSelected] = useState("resume");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.body.className = darkMode ? "bg-dark text-light" : "bg-light text-dark";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className={`d-flex flex-column min-vh-100 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}>
      <div className="container mt-4 flex-grow-1">
        {/* Header + Toggle */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="text-center flex-grow-1">ResumeXpert</h1>

          {/* Emoji Capsule Toggle */}
          <div className="emoji-toggle" onClick={() => setDarkMode(!darkMode)}>
            <div className={`emoji-slider ${darkMode ? "dark" : "light"}`}>
              <span className="emoji">{darkMode ? "🌙" : "🌞"}</span>
            </div>
          </div>
        </div>

        {/* Toggle Buttons */}
        <div className="d-flex justify-content-center gap-2 mb-4">
          <button
            className={`btn ${selected === "resume" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setSelected("resume")}
          >
            Resume
          </button>
          <button
            className={`btn ${selected === "cover" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setSelected("cover")}
          >
            Cover Letter
          </button>
        </div>

        {selected === "resume" ? <ResumeForm /> : <CoverLetterForm />}
      </div>

      {/* Footer */}
      <footer className={`text-center py-3 mt-auto ${darkMode ? "bg-secondary text-light" : "bg-dark text-light"}`}>
        <div>
          Made with ❤️ by <strong>Yash Jain</strong> | All Rights Reserved © {new Date().getFullYear()}
          <br />
          <small>📧 yash71288@gmail.com</small>
        </div>
      </footer>
    </div>
  );
};

export default App;
