import React, { useEffect, useRef, useState } from "react";
import "./home.css";
import manjar from "../../assets/manjar.jpg";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaFacebookSquare,
  FaLinkedin,
  FaWhatsappSquare,
} from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

function Home() {
  const glowRef = useRef(null);

  // ✅ Typed text state
  const roles = ["Frontend Developer", "React Developer", "UI Developer"];
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  /* ===== CURSOR GLOW (same as before) ===== */
  useEffect(() => {
    const glow = glowRef.current;
    const moveGlow = (e) => {
      glow.style.background = `radial-gradient(
        350px at ${e.clientX}px ${e.clientY}px,
        rgba(56,189,248,0.1),
        transparent 70%
      )`;
    };
    window.addEventListener("mousemove", moveGlow);
    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);

  /* ===== TYPED TEXT EFFECT ===== */
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!deleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 90);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 60);
    } else if (!deleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section className="home">
      {/* cursor glow */}
      <div className="cursor-glow" ref={glowRef}></div>

      <div className="home-content">
        {/* LEFT */}
        <div className="left">
          <p className="tag">WELCOME TO MY WORLD</p>

          {/* <h1>
            Hello, I'm <span>Manjar Alam</span>
          </h1> */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            Hello, I'm <span>Manjar Alam</span>
          </motion.h1>

          {/* ✅ Typed text here */}
          <h2 className="typed">
            {text}
            <span className="cursor">|</span>
          </h2>

          <p className="desc">
            I build modern, animated & performance-focused web applications
            using React & latest UI techniques.
          </p>

          <div className="btns">
            <Link to="/projects">
              <button className="btn primary">Projects</button>
            </Link>
            <Link to="/contact">
              <button className="btn outline">Contact</button>
            </Link>
          </div>

          {/* <div className="icons">
            <a  className="icon"><FaLinkedin /></a>
            <a className="icon"><FaWhatsappSquare /></a>
            <a className="icon"><FaSquareInstagram /></a>
            <a className="icon"><FaFacebookSquare /></a>

          </div> */}
          <div className="icons">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/manjar-alam-a78001301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://wa.me/918252486411"
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaWhatsappSquare />
            </a>


            {/* Instagram */}
            <a
              href="https://www.instagram.com/sr.manzaralam?igsh=MWt1bzIyMmFsYWtycw=="
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaSquareInstagram />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1HLT6FBWiy/"
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaFacebookSquare />
            </a>
          </div>

        </div>

        {/* RIGHT */}
        <div className="right">
          <img src={manjar} alt="Manjar Alam" />
        </div>
      </div>
    </section>
  );
}

export default Home;
