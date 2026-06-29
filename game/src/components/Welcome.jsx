import React from "react";

function Welcome({ onEnter }) {
  return (
    <div className="welcome-page">

      <div className="welcome-card">

        <h1 className="game-title">
          🎮 Number Word Game System
        </h1>

        <p className="game-description">
          Improve your Maths Skills with Fun Challenges,
          Levels, Coins, Rewards and Achievements.
        </p>

        <button
          className="enter-btn"
          onClick={onEnter}
        >
          ENTER GAME
        </button>

      </div>

    </div>
  );
}

export default Welcome;