import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      <nav>
        <div className="logo">Suno</div>
        <div>
          <button className="nav-btn">Sign In</button>
          <button className="nav-btn primary">Sign Up</button>
        </div>
      </nav>
      <main>
        <h1>Make any song you can imagine</h1>
        <p>Start with a simple prompt or dive into our pro editing tools. Your next track is just a step away.</p>
        <div className="input-group">
          <input type="text" placeholder="Type any idea you have" />
          <button className="main-btn">Create</button>
        </div>
        <button className="musician-btn">I'm a musician</button>
      </main>
      <footer>
        <span>© 2025 Suno, Inc.</span>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Work at Suno</a>
          <a href="#">Blog</a>
          <a href="#">Pricing</a>
          <a href="#">Help</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
