import React from "react";
import "./home.css";
import manjar from "../../assets/manjar.jpg";
import { Link } from "react-router-dom";
import { FaFacebookSquare, FaLinkedin, FaWhatsappSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";

function Home() {
  return (
    <div className="cont-1">
      {/* Left Section */}
      <div className="manjarhome">
        <h3 className="m0">
          <span>I'Am</span> Manjar Alam
        </h3>
        <h1 className="m1">
          Frontend <span>Developer</span>
        </h1>
        <Link to="/contact">
          <button className="m2">CONTACT ME</button>
        </Link>
      </div>

      {/* Right Section */}
      <div id="md">
        <img src={manjar} alt="Manjar Alam" />
        <div className="icon">
          <a
            href="https://www.linkedin.com/in/manjar-alam-a78001301"
            className="mp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a href="#" className="mp">
            <FaWhatsappSquare />
          </a>
          <a href="#" className="mp">
            <FaSquareInstagram />
          </a>
          <a href="#" className="mp">
            <FaFacebookSquare />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Home;
