import React, { useEffect, useRef } from "react";
import "./contact.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import { MdLocationOn, MdEmail, MdCall } from "react-icons/md";

function Contact() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    const moveGlow = (e) => {
      glow.style.background = `radial-gradient(
        200px at ${e.clientX}px ${e.clientY}px,
        rgba(56,189,248,0.22),
        transparent 90%
      )`;
    };

    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  return (
    <section className="contact-section" id="contact">
      {/* cursor glow */}
      <div className="cursor-glow" ref={glowRef}></div>

      <h2 className="contact-title">Get In Touch</h2>

      <div className="contact-container">
        {/* LEFT */}
        <div className="contact-info">
          <div className="info-item">
            <MdLocationOn className="icon" />
            <div>
              <h4>Location</h4>
              <p>New Delhi, Delhi 110025</p>
            </div>
          </div>

          <div className="info-item">
            <MdCall className="icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 82524 86411</p>
            </div>
          </div>

          <div className="info-item">
            <MdEmail className="icon" />
            <div>
              <h4>Email</h4>
              <p>manjarmd690@gmail.com</p>
            </div>
          </div>

          {/* <div className="socials">
            <h4>Follow Me</h4>
            <div className="social-icons">
              <a><FaLinkedinIn /></a>
              <a><FaWhatsapp /></a>
              <a><FaInstagram /></a>
              <a><FaFacebookF /></a>
             
            </div>
          </div> */}
          <div className="socials">
  <h4>Follow Me</h4>

  <div className="social-icons">
    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/manjar-alam-a78001301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
    >
      <FaLinkedinIn />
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

    {/* Instagram */}
    <a
      href="https://www.instagram.com/sr.manzaralam?igsh=MWt1bzIyMmFsYWtycw=="
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
    >
      <FaInstagram />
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
</div>

        </div>

        {/* RIGHT */}
        <div className="contact-form">
          <form>
            <div className="input-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="input-group">
              <input type="text" placeholder="Subject" required />
            </div>
            <div className="input-group">
              <textarea placeholder="Your Message" rows="5" required />
            </div>
            <button type="submit" className="send-btn">
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
