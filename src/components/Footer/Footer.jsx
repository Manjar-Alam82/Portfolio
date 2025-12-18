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

        {/* <div className="social-links">
          <a><FaLinkedinIn /></a>
          <a><FaGithub /></a>
          <a><FaInstagram /></a>
          <a><FaWhatsapp /></a>
          <a><FaFacebookF /></a>
        </div> */}
        <div className="social-links">
  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/manjar-alam-a78001301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <FaLinkedinIn />
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/Manjar-Alam82"
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <FaGithub />
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/sr.manzaralam?igsh=MWt1bzIyMmFsYWtycw=="
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <FaInstagram />
  </a>

  {/* WhatsApp */}
  <a
    href="https://wa.me/918252486411"
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <FaWhatsapp />
  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/share/1HLT6FBWiy/"
    target="_blank"
    rel="noopener noreferrer"
    className="social-icon"
  >
    <FaFacebookF />
  </a>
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
