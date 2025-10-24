import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import cssLang from "react-syntax-highlighter/dist/esm/languages/prism/css";
import htmlLang from "react-syntax-highlighter/dist/esm/languages/prism/markup";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import Confetti from "react-confetti";
import {
  FaArrowRight,
  FaArrowLeft,
  FaLightbulb,
  FaCheck,
  FaTimes,
  FaTrophy,
  FaRedoAlt,
  FaRegSmile,
  FaClock,
} from "react-icons/fa";
import { loadQuestions } from "../data/questions";
import "../styles/quiz.css";

SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("css", cssLang);
SyntaxHighlighter.registerLanguage("html", htmlLang);

export default function Quiz() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [username, setUsername] = useState("");
  const [category, setCategory] = useState("");
  const [timer, setTimer] = useState(30);
  const timerRef = useRef(null);

  const playBeep = (frequency = 800, duration = 120) => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);

    oscillator.start();
    oscillator.stop(ctx.currentTime + duration / 1000);
  };

  useEffect(() => {
    const cat = localStorage.getItem("mg_active_category") || "JavaScript";
    const name = localStorage.getItem("mg_player_name") || "Player";
    const all = loadQuestions();
    const selected = all[cat] ? all[cat].slice(0, 15) : [];
    setQuestions(selected);
    setUsername(name);
    setCategory(cat);
  }, []);

  useEffect(() => {
    if (showResult || !questions.length) return;
    setTimer(30);
    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleNext(true); // auto next if time runs out
          return 0;
        } else {
          if (prev <= 6 && prev > 1) playBeep();
          return prev - 1;
        }
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line
  }, [currentIndex, showResult, questions]);

  const handleNext = (auto = false) => {
    if (selectedOption === null && !auto)
      return alert("Please select an option!");

    const currentQ = questions[currentIndex];
    const correct = currentQ.correctAnswer === selectedOption;
    const newAnswers = [
      ...answers,
      { ...currentQ, selectedOption, correct },
    ];
    setAnswers(newAnswers);
    setSelectedOption(null);
    setShowHint(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const handleBack = () => {
    if (currentIndex === 0) return;
    setCurrentIndex((prev) => prev - 1);
    setSelectedOption(answers[currentIndex - 1]?.selectedOption || null);
  };

  const finishQuiz = (finalAnswers) => {
    clearInterval(timerRef.current);
    const correctCount = finalAnswers.filter((a) => a.correct).length;
    setScore(correctCount);
    setShowResult(true);

    if (correctCount >= 12) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    const leaderboard = JSON.parse(localStorage.getItem("mg_leaderboard")) || [];
    leaderboard.push({
      name: username,
      category,
      score: correctCount,
      total: questions.length,
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("mg_leaderboard", JSON.stringify(leaderboard));
  };

  const restartQuiz = () => window.location.reload();

  if (!questions.length) return <div className="loading">Loading questions...</div>;

  const q = questions[currentIndex];

  return (
    <div className="quiz-page">
      {showConfetti && <Confetti />}

      {!showResult ? (
        <div className="quiz-card glass">
          <div className="quiz-header">
            <h1>{category} Quiz</h1>
            <p><strong>Player:</strong> {username}</p>
            <p>
              Question {currentIndex + 1} of {questions.length}{" "}
              <span className="timer"><FaClock /> {timer}s</span>
            </p>
          </div>

          <div className="question-section">
            <h2>{q.question}</h2>
            {q.code && (
              <SyntaxHighlighter
                language={
                  category === "JavaScript"
                    ? "javascript"
                    : category === "React"
                    ? "jsx"
                    : category === "CSS"
                    ? "css"
                    : "html"
                }
                style={dracula}
                className="code-box"
                wrapLines
              >
                {q.code}
              </SyntaxHighlighter>
            )}

            <div className="options">
              {q.options.map((opt, i) => (
                <label
                  key={i}
                  className={`option ${selectedOption === opt ? "selected" : ""}`}
                  onClick={() => setSelectedOption(opt)}
                >
                  {opt}
                </label>
              ))}
            </div>

            {showHint && (
              <div className="hint-box">
                <FaLightbulb className="hint-icon" /> {q.hint}
              </div>
            )}

            <div className="controls">
              <button className="btn" onClick={handleBack} disabled={currentIndex === 0}>
                <FaArrowLeft /> Back
              </button>
              <button className="btn hint-btn" onClick={() => setShowHint(!showHint)}>
                <FaLightbulb /> {showHint ? "Hide Hint" : "Show Hint"}
              </button>
              <button className="btn next-btn" onClick={() => handleNext(false)}>
                {currentIndex + 1 === questions.length ? <FaCheck /> : <FaArrowRight />}{" "}
                {currentIndex + 1 === questions.length ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="result-card glass">
          <div className="result-header">
            <FaTrophy className="trophy-icon" />
            <h2>Quiz Complete!</h2>
            <p>
              {username}, your score: <strong>{score}</strong> / {questions.length}
            </p>
            {score >= 12 ? (
              <p className="success-text">Excellent! You're a coding star!</p>
            ) : (
              <p className="fail-text">
                <FaRegSmile /> Don’t worry, {username}! Keep practicing and you’ll shine next time.
              </p>
            )}
          </div>

          <div className="answer-review">
            <h3>Review Incorrect Answers:</h3>
            {answers.filter(a => !a.correct).length === 0 ? (
              <p>Perfect score! You got all questions right 🎉</p>
            ) : (
              answers
                .filter(a => !a.correct)
                .map((a, i) => (
                  <div key={i} className="review-item">
                    <p><strong>Q:</strong> {a.question}</p>
                    {a.code && (
                      <SyntaxHighlighter
                        language={category === "JavaScript" ? "javascript" : category === "React" ? "jsx" : category === "CSS" ? "css" : "html"}
                        style={dracula}
                        className="code-box"
                      >
                        {a.code}
                      </SyntaxHighlighter>
                    )}
                    <p className="wrong">Your Answer: {a.selectedOption}</p>
                    <p className="correct">Correct Answer: {a.correctAnswer}</p>
                  </div>
                ))
            )}
          </div>

          <div className="result-actions">
            <button className="btn restart" onClick={restartQuiz}>
              <FaRedoAlt /> Play Again
            </button>
            <button className="btn" onClick={() => navigate("/leaderboard")}>
              <FaTrophy /> Leaderboard
            </button>
            <button className="btn" onClick={() => navigate("/category")}>
              <FaArrowLeft /> Categories
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
