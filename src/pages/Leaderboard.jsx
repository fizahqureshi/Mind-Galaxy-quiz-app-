 import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaTrophy,
  FaUser,
  FaStar,
  FaRedoAlt,
  FaTrash,
  FaMedal,
} from "react-icons/fa";
import "../styles/leaderboard.css";

export default function Leaderboard() {
  const [scores, setScores] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("mg_leaderboard")) || [];
    const sorted = [...data].sort((a, b) => b.score - a.score);
    setScores(sorted);
  }, []);

  const clearLeaderboard = () => {
    if (window.confirm("Are you sure you want to clear the leaderboard?")) {
      localStorage.removeItem("mg_leaderboard");
      setScores([]);
    }
  };

  const getMedalIcon = (index) => {
    if (index === 0)
      return <FaMedal style={{ color: "#FFD700", fontSize: "20px" }} />;
    if (index === 1)
      return <FaMedal style={{ color: "#C0C0C0", fontSize: "20px" }} />;
    if (index === 2)
      return <FaMedal style={{ color: "#CD7F32", fontSize: "20px" }} />;
    return index + 1;
  };

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-card glass">
        <div className="leaderboard-header">
          <FaTrophy className="trophy-icon" />
          <h1>Leaderboard</h1>
          <p className="leaderboard-subtitle">
            <FaStar className="subtitle-icon" /> Top coders of the galaxy
          </p>
        </div>

        {scores.length > 0 ? (
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>#</th>
                <th><FaUser /> Player</th>
                <th>Category</th>
                <th>Level</th>
                <th>Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((s, i) => (
                <tr
                  key={i}
                  className={
                    i === 0
                      ? "first-place"
                      : i === 1
                      ? "second-place"
                      : i === 2
                      ? "third-place"
                      : ""
                  }
                >
                  <td>{getMedalIcon(i)}</td>
                  <td>{s.name}</td>
                  <td>{s.category}</td>
                  <td>{s.level}</td>
                  <td>
                    {s.score}/{s.total}{" "}
                    {s.score >= 12 && <FaStar className="star-icon" />}
                  </td>
                  <td>{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">
            <FaTrophy className="no-data-icon" /> No scores yet take a quiz to
            enter the leaderboard!
          </p>
        )}

        <div className="leaderboard-actions">
          <button className="btn" onClick={() => navigate("/category")}>
            <FaArrowLeft /> Back to Categories
          </button>
          <button className="btn" onClick={() => navigate("/quiz")}>
            <FaRedoAlt /> Play Again
          </button>
          {scores.length > 0 && (
            <button className="btn danger" onClick={clearLeaderboard}>
              <FaTrash /> Clear Leaderboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
