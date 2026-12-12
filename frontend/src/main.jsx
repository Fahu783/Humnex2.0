import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand">HUMNEX</div>
        <span className="tag">Human earning & assistance network</span>
      </header>
      <section className="hero">
        <p className="eyebrow">HYPERLOCAL HELP • SHARED OPPORTUNITY</p>
        <h1>Help nearby. Earn locally.</h1>
        <p>Connect residents who need assistance with people who have the time and skills to help.</p>
        <div className="actions">
          <button onClick={() => alert('Requester journey: to be implemented in Stage 1.')}>Request help</button>
          <button className="secondary" onClick={() => alert('Earner journey: to be implemented in Stage 1.')}>Become an earner</button>
        </div>
      </section>
      <section className="cards">
        <article><h2>Requester</h2><p>Create and track a neighbourhood task.</p></article>
        <article><h2>Earner</h2><p>Share your skills and availability.</p></article>
        <article><h2>Trust & Safety</h2><p>Clear task status, handover checks and reporting.</p></article>
      </section>
      <footer>Prototype scaffold • Demo only • No real payments enabled</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
