import React from "react";
import "./footer.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">
          Manjar<span>Alam</span>
        </h2>

        <p className="footer-text">
          Turning ideas into interactive realities 💻✨
        </p>

        <div className="social-links">
          <a><FaLinkedinIn /></a>
          <a><FaGithub /></a>
          <a><FaInstagram /></a>
          <a><FaWhatsapp /></a>
          <a><FaFacebookF /></a>
        </div>

        <div className="footer-bottom">
          <p>
            © 2025 <span>Manjar Alam</span> | All Rights Reserved ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
