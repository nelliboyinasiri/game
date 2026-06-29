import React, { useEffect } from "react";

function GameOver({
  score,
  coins,
  level,
  onPlayAgain,
}) {

  const highScore =
    Number(localStorage.getItem("highScore")) || 0;

  useEffect(() => {

    if (score > highScore) {
      localStorage.setItem(
        "highScore",
        score
      );
    }

    localStorage.setItem(
      "lastLevel",
      level
    );

  }, []);

  const finalHigh =
    Number(localStorage.getItem("highScore")) || score;

  return (
    <div className="gameover-container">

      <div className="gameover-card">

        <h1 className="gameover-title">
          🎮 Game Over
        </h1>

        <div className="result-box">

          <div className="result-item">
            ⭐ Final Score
            <span>{score}</span>
          </div>

          <div className="result-item">
            🪙 Total Coins
            <span>{coins}</span>
          </div>

          <div className="result-item">
            🏆 Highest Score
            <span>{finalHigh}</span>
          </div>

          <div className="result-item">
            🚀 Level Reached
            <span>{level}</span>
          </div>

        </div>

        <div className="achievement-area">

          {score >= 10 && (
            <div className="achievement">
              🥉 Achievement Unlocked:
              Score 10
            </div>
          )}

          {score >= 25 && (
            <div className="achievement">
              🥈 Achievement Unlocked:
              Score 25
            </div>
          )}

          {score >= 50 && (
            <div className="achievement">
              🥇 Achievement Unlocked:
              Score 50
            </div>
          )}

          {score >= 100 && (
            <div className="achievement">
              👑 Achievement Unlocked:
              Score 100
            </div>
          )}

        </div>

        <button
          className="play-again-btn"
          onClick={onPlayAgain}
        >
          🔄 Play Again
        </button>

      </div>

    </div>
  );
}

export default GameOver;