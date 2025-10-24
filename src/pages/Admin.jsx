 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaLock, FaSignInAlt } from "react-icons/fa";
import "../styles/admin.css";

export default function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "mindgalaxy123",
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem("mg_admin", true);
      alert("Welcome back, Admin!");
      navigate("/admin/dashboard"); 
    } else {
      alert("Invalid credentials. Try again.");
    }
  };



  return (
    <div className="admin-page">
      <div className="admin-card">
        <div className="admin-header">
          <FaUserShield />
          <h2>Admin Login</h2>
        </div>
        <p className="admin-subtext">Access the Mind Galaxy Control Panel</p>

        <form className="admin-form" onSubmit={handleLogin}>
          <label>
            <FaUserShield /> Username
          </label>
          <input
            type="text"
            className="admin-input"
            placeholder="Enter admin username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>
            <FaLock /> Password
          </label>
          <input
            type="password"
            className="admin-input"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            <FaSignInAlt /> Login
          </button>
        </form>
      </div>
    </div>
  );
}
