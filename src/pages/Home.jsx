import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import "../styles/home.css";

export default function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: -60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" }
    );
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0 },
      { opacity: 1, delay: 1, duration: 1 }
    );
    gsap.fromTo(
      buttonRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        delay: 1.5,
        duration: 1,
        ease: "elastic.out(1, 0.4)",
        repeat: -1,
        yoyo: true,
      }
    );
  }, []);

  return (
    <div className="home-landing">
      <div className="stars-bg"></div>

      <div className="home-content">
        <h1 ref={titleRef}>Welcome to Mind Galaxy</h1>
        <p ref={subtitleRef}>Because your brain deserves to shine among the stars</p>
        <button
          ref={buttonRef}
          className="glow-btn"
          onClick={() => navigate("/category")}
        >
          <FaPlay /> Play Now
        </button>
      </div>
    </div>
  );
}
