 import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaRocket, FaUserCircle, FaStar, FaGamepad, FaPlus } from "react-icons/fa";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
  
      <div className="nav-left" onClick={() => navigate("/")}>
        <FaRocket className="logo-icon" />
        <span className="logo-text">Mind Galaxy</span>
      </div>
      <div className="nav-center">
        <NavLink to="/category" className="nav-link">
          <FaStar /> Quizzes
        </NavLink>

        <NavLink to="/leaderboard" className="nav-link">
          <FaUserCircle /> Leaderboard
        </NavLink>

        <button
          className="nav-play-btn"
          onClick={() => navigate("/category")}
        >
          <FaGamepad /> Play Now
        </button>
      </div>
      <div className="nav-right">
        <NavLink to="/admin" className="nav-link">
          <FaPlus /> Add Quiz
        </NavLink>
        <FaUserCircle className="avatar" />
      </div>
    </nav>
  );
}
