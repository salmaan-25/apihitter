import { useState } from "react";

const WelcomePage = ({ onGetStarted }: { onGetStarted: () => void }) => {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <section className="welcome">
      <div className="welcome-hero">
        <div className={`note ${noteOpen ? "is-open" : ""}`}>
          <div className="note-header">
            <span className="note-pin" aria-hidden="true"></span>
            <p className="note-title">Welcome note</p>
          </div>
          <p className="note-body">
            Drop any API, pick how much you want back, and let API Hitter do the
            rest. Built for fast experiments and clean JSON previews.
          </p>
          {noteOpen && (
            <div className="note-tips">
              <p>Tip 1: Paste a full URL with https://</p>
              <p>Tip 2: Try arrays like /users or /posts</p>
            </div>
          )}
          <button
            className="note-toggle"
            onClick={() => setNoteOpen((open) => !open)}
          >
            {noteOpen ? "Hide tips" : "Open tips"}
          </button>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">Interactive playground</p>
          <h1>Hit APIs with style and control.</h1>
          <p className="hero-text">
            Give it a URL, set a response size, and preview clean results
            instantly. Your data stays front and center.
          </p>
          <div className="hero-actions">
            <button className="cta" onClick={onGetStarted}>
              Get started
            </button>
            <button className="ghost" onClick={() => setNoteOpen(true)}>
              Read the note
            </button>
          </div>
          <div className="hero-meta">
            <span>Live JSON preview</span>
            <span>Simple controls</span>
            <span>Zero setup</span>
          </div>
        </div>
      </div>

      <div className="welcome-footer">
        <div>
          <h2>What you can do</h2>
          <p>Test endpoints, see smaller payloads, and move faster.</p>
        </div>
        <div className="pill-row">
          <span>REST APIs</span>
          <span>Public data</span>
          <span>Mock servers</span>
        </div>
      </div>
    </section>
  );
};

export default WelcomePage;
