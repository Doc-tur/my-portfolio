import React, { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top nav-glass">
      <div className="container">
        <a className="navbar-brand brand" href="#home" onClick={closeMenu}>
          <img
            src="/profile.png"
            alt="Mukhtar's profile"
            className="rounded-circle"
            style={{
              width: '35px',
              height: '35px',
              objectFit: 'cover',
              border: '2px solid #a3e635'
            }}
          />
        </a>
        <button className="navbar-toggler" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-4">
            {[['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']].map(([label, href]) => (
              <a key={label} className="nav-link" href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="btn btn-outline-accent nav-cta" href="mailto:hello@mukhtarem.dev">Let's talk <i className="bi bi-arrow-up-right" /></a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
