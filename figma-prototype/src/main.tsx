import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./embed.css";

// Demo host page: grey placeholders stand in for a rental company's own site,
// so the widget is always reviewed the way it ships — embedded. Add ?bare to hide them.
const bare = new URLSearchParams(window.location.search).has("bare");

function HostPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="host-page">
      <header className="host-header" aria-label="Host website header (placeholder)">
        <div className="host-inner">
          <span className="host-logo" />
          <nav className="host-nav" aria-hidden="true">
            <span /><span /><span /><span />
          </nav>
        </div>
      </header>
      <div className="host-inner host-content">
        <section className="host-intro" aria-hidden="true">
          <span className="host-line w40 tall" />
          <span className="host-line w60" />
        </section>
        <div className="host-slot">{children}</div>
        <section className="host-below" aria-hidden="true">
          <span className="host-line w30 tall" />
          <span className="host-line w80" />
          <span className="host-line w70" />
          <div className="host-cards"><span /><span /><span /></div>
        </section>
      </div>
      <footer className="host-footer" aria-hidden="true">
        <div className="host-inner"><span className="host-line w30" /></div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>{bare ? <App /> : <HostPage><App /></HostPage>}</React.StrictMode>,
);
