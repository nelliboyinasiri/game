import React, { useEffect, useState } from "react";

function GameScreen({
  mode,
  score,
  setScore,
  coins,
  setCoins,
  level,
  setLevel,
  onGameOver,
}) {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState(0);

  const [timer, setTimer] = useState(30);
  const [running, setRunning] = useState(false);

  const [streak, setStreak] = useState(0);

  useEffect(() => {
    generateQuestion();
  }, []);

  useEffect(() => {

    let interval;

    if (running && timer > 0) {

      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

    }

    if (timer <= 0) {
      onGameOver();
    }

    return () => clearInterval(interval);

  }, [running, timer]);

  const generateQuestion = () => {

    let max = 10;

    if (level === 2) max = 20;
    if (level === 3) max = 50;
    if (level >= 4) max = 100;

    let a = Math.floor(Math.random() * max) + 1;
    let b = Math.floor(Math.random() * max) + 1;

    switch (mode) {

      case "add":
        setQuestion(`${a} + ${b}`);
        setCorrectAnswer(a + b);
        break;

      case "subtract":
        setQuestion(`${a} - ${b}`);
        setCorrectAnswer(a - b);
        break;

      case "multiply":
        setQuestion(`${a} × ${b}`);
        setCorrectAnswer(a * b);
        break;

      case "divide":
        const product = a * b;
        setQuestion(`${product} ÷ ${b}`);
        setCorrectAnswer(a);
        break;

      default:
        break;
    }
  };

  const checkAnswer = () => {

    if (Number(answer) === correctAnswer) {

      const newScore = score + 1;

      setScore(newScore);
      setStreak(streak + 1);

      if (newScore % 10 === 0) {
        const newCoins = coins + 10;
        setCoins(newCoins);
        localStorage.setItem("coins", newCoins);
      }

      if (newScore % 5 === 0) {
        setLevel(level + 1);
      }

      generateQuestion();

    } else {

      alert(
        `❌ Wrong Answer!\nCorrect Answer: ${correctAnswer}`
      );

      setStreak(0);

      generateQuestion();
    }

    setAnswer("");
  };

  return (
    <div className="game-page">

      {/* Top Bar */}

      <div className="top-bar">

        <div className="info-box">
          ⏰ {timer}s
        </div>

        <div className="info-box">
          ⭐ {score}
        </div>

        <div className="info-box">
          🪙 {coins}
        </div>

        <div className="info-box">
          🏆 Lv {level}
        </div>

      </div>

      {/* Progress */}

      <div className="progress-container">

        <div
          className="progress-fill"
          style={{
            width: `${(timer / 30) * 100}%`,
          }}
        />

      </div>

      {/* Main Card */}

      <div className="game-card">

        <h2>Current Mode</h2>

        <h3 className="mode-name">
          {mode.toUpperCase()}
        </h3>

        <div className="question-box">
          {question}
        </div>

        <input
          type="number"
          placeholder="Enter Answer"
          value={answer}
          onChange={(e) =>
            setAnswer(e.target.value)
          }
        />

        <div className="button-group">

          <button
            className="game-btn"
            onClick={() => setRunning(true)}
          >
            ▶ Start
          </button>

          <button
            className="game-btn"
            onClick={checkAnswer}
          >
            ✅ Submit
          </button>

          <button
            className="game-btn"
            onClick={() => setRunning(false)}
          >
            ⏸ Pause
          </button>

          <button
            className="game-btn"
            onClick={() => setRunning(true)}
          >
            ▶ Resume
          </button>

        </div>

        <div className="streak-box">
          🔥 Streak : {streak}
        </div>

      </div>

      {/* Achievements */}

      <div className="achievement-section">

        <h2>Achievements</h2>

        <div className="badges">

          {score >= 10 && (
            <span className="badge">
              🥉 Score 10
            </span>
          )}

          {score >= 25 && (
            <span className="badge">
              🥈 Score 25
            </span>
          )}

          {score >= 50 && (
            <span className="badge">
              🥇 Score 50
            </span>
          )}

          {score >= 100 && (
            <span className="badge">
              👑 Score 100
            </span>
          )}

        </div>

      </div>

    </div>
  );
}

export default GameScreen;