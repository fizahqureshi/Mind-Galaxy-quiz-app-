 import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { FaRocket } from "react-icons/fa";
import "../styles/home.css";

export default function AnimatedHeading({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <h1 className="home-title" ref={ref}>
      <FaRocket className="icon" />
      {text}
    </h1>
  );
}
