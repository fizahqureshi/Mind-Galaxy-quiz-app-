import React from "react";
import { FaGithub, FaLinkedin, FaGlobe, FaHeart } from "react-icons/fa";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-title">🌌 Mind Galaxy</h3>
        <p className="footer-tagline">Where Knowledge Meets Imagination</p>

        <div className="footer-icons">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://mindgalaxy.com" target="_blank" rel="noopener noreferrer">
            <FaGlobe />
          </a>
        </div>

        <p className="footer-credit">
         created by <span>Fiza Muhammad Hanif</span> 
        </p>
        <p className="footer-copy">© {new Date().getFullYear()} Mind Galaxy. All rights reserved.</p>
      </div>
    </footer>
  );
}
