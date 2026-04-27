import { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import WorkspacePage from "./pages/WorkspacePage";
import "./App.css";

function App() {
  const [view, setView] = useState<"welcome" | "hitter">("welcome");

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand-badge" aria-label="API Hitter">
          <img
            className="brand-mark"
            src="/Gemini_Generated_Image_rldc4mrldc4mrldc.svg"
            alt="API Hitter"
          />
        </div>
        {view === "hitter" && (
          <button className="ghost" onClick={() => setView("welcome")}>
            Back to welcome
          </button>
        )}
      </header>

      {view === "welcome" ? (
        <WelcomePage onGetStarted={() => setView("hitter")} />
      ) : (
        <WorkspacePage />
      )}
    </div>
  );
}

export default App;
