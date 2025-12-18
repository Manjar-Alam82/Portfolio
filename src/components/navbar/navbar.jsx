import React, { useState, useEffect } from "react";
import "./navbar.css";
import { FaGithub, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}>
      <nav className="navbar">
        {/* Logo */}
        <h2 className="logo">
          Manjar<span> Alam</span>
        </h2>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>

        {/* Links */}
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {["Home", "About", "Skills", "Education", "Projects", "Contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`/${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>

       {/* Github */}
<a
  className="github-btn"
  href="https://github.com/Manjar-Alam82"
  target="_blank"
  rel="noopener noreferrer"
>
  <FaGithub /> GitHub
</a>

      </nav>
    </header>
  );
}

export default Navbar;
