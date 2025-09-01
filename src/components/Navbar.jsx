import React, { useState } from "react";
import "../App.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        

        <nav className="navlinks" aria-label="Primary">
          <img src="/assets/Nav.png" alt="nav-options-left" />
          <div><img src="/assets/logo.png" alt="logo" /></div>
          <img src="/assets/moreOptions.png" alt="nav-options-left" />
          <img src="/assets/link.png" alt="nav-options-left" />
          <img src="/assets/bag.png" alt="nav-options-left" />
    
        </nav>

        <div className="actions">
          <button className="hamburger" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu">
            ☰
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="container mobile-menu">
          <a href="#shop" onClick={() => setOpen(false)}>Shop</a>
          <a href="#explore" onClick={() => setOpen(false)}>Explore</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#help" onClick={() => setOpen(false)}>Help</a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
