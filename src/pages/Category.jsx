 import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { useNavigate } from "react-router-dom";
import "../styles/category.css";

export default function Category() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");

  const categories = [
    { label: "HTML", color: "#f16529" },
    { label: "CSS", color: "#2965f1" },
    { label: "JavaScript", color: "#f7df1e" },
    { label: "React", color: "#61dafb" },
  ];

  const openModal = (cat) => {
    setActiveCategory(cat);
    setShowModal(true);
  };

  const startQuiz = () => {
    if (!playerName.trim()) {
      alert("Please enter your name before starting!");
      return;
    }
    localStorage.setItem("mg_active_category", activeCategory);
    localStorage.setItem("mg_player_name", playerName);
    localStorage.setItem("mg_difficulty", difficulty);
    navigate("/quiz");
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <h1 className="category-title">Choose Your Galaxy</h1>
        <p className="category-subtitle">
          Select a category to begin your cosmic coding challenge
        </p>
      </div>

      <div className="planet-line">
        {categories.map((cat) => (
          <div
            key={cat.label}
            className="planet-container"
            onClick={() => openModal(cat.label)}
          >
            <div className="planet">
              <Canvas camera={{ position: [0, 0, 3] }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[2, 2, 5]} intensity={1.2} />
                <Sphere args={[1, 64, 64]} scale={1.2}>
                  <MeshDistortMaterial
                    color={cat.color}
                    attach="material"
                    distort={0.3}
                    speed={2}
                    roughness={0.4}
                  />
                </Sphere>
                <OrbitControls enableZoom={false} enablePan={false} autoRotate />
              </Canvas>
            </div>
            <span className="planet-label">{cat.label}</span>
          </div>
        ))}
      </div>

    
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-card">
            <h2 className="modal-title">Ready for {activeCategory}?</h2>
            <p className="modal-sub">Enter your name & choose difficulty</p>

            <input
              type="text"
              placeholder="Your name"
              className="input-box"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
            />

            <div className="difficulty-select">
              {["Easy", "Medium", "Hard"].map((lvl) => (
                <label key={lvl}>
                  <input
                    type="radio"
                    name="difficulty"
                    value={lvl}
                    checked={difficulty === lvl}
                    onChange={(e) => setDifficulty(e.target.value)}
                  />
                  {lvl}
                </label>
              ))}
            </div>

            <div>
              <button className="start-btn" onClick={startQuiz}>
                Start
              </button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
