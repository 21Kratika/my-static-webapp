import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="page">
      <section className="card">
        <div className="status"><span className="dot" /> Static site is running</div>
        <h1>Hello, Azure! 👋</h1>
        <p className="intro">
          This is a simple React website deployed with Azure Static Web Apps.
        </p>
        <div className="details">
          <div>
            <span className="label">Application</span>
            <strong>React + Vite</strong>
          </div>
          <div>
            <span className="label">Hosting</span>
            <strong>Azure Static Web Apps</strong>
          </div>
          <div>
            <span className="label">Purpose</span>
            <strong>Deployment test</strong>
          </div>
        </div>
        <p className="footer">If you can see this page, your deployment is working.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
