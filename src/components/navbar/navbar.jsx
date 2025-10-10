import React, { useState } from "react";
import "./navbar.css";
import { FaGithub, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="main">
      <nav>
        <h2 className="logo">Manjar Alam</h2>

        {/* Hamburger Icon */}
        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Navigation Links */}
        <ul className={isOpen ? "nav-links open" : "nav-links"}>
          <li>
            <a href="/" onClick={closeMenu}>Home</a>
          </li>
          <li>
            <a href="/about" onClick={closeMenu}>About</a>
          </li>
          <li>
            <a href="/skill" onClick={closeMenu}>Skills</a>
          </li>
          <li>
            <a href="/education" onClick={closeMenu}>Education</a>
          </li>
          <li>
            <a href="/project" onClick={closeMenu}>Project</a>
          </li>
          <li>
            <a href="/contact" onClick={closeMenu}>Contact Us</a>
          </li>
        </ul>

        <button className="git1">
          <FaGithub /> Github
        </button>
      </nav>
    </div>
  );
}

export default Navbar;
