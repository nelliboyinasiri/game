import { useState } from "react";

import Welcome from "./components/Welcome";
import GameOver from "./components/Gameover";
import GameScreen from "./components/Gamescreen";
import ModeSelection from "./components/Modeselection";
import Leaderboard from "./components/Leaderboard";
import Achievements from "./components/Achievements";

import "./style.css";

function App() {
  const [page, setPage] = useState("welcome");

  const [mode, setMode] = useState("");

  const [score, setScore] = useState(0);

  const [coins, setCoins] = useState(
    Number(localStorage.getItem("coins")) || 0
  );

  const [level, setLevel] = useState(
    Number(localStorage.getItem("lastLevel")) || 1
  );

  const [darkMode, setDarkMode] = useState(false);

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setPage("game");
  };

  const handleGameOver = () => {
    const highScore =
      Number(localStorage.getItem("highScore")) || 0;

    if (score > highScore) {
      localStorage.setItem("highScore", score);
    }

    localStorage.setItem("coins", coins);
    localStorage.setItem("lastLevel", level);

    setPage("gameover");
  };

  const playAgain = () => {
    setScore(0);
    setLevel(1);
    setPage("mode");
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* Dark Mode Button */}
      <button
        className="dark-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>

      {/* Welcome Screen */}
      {page === "welcome" && (
        <Welcome
          onEnter={() => setPage("mode")}
        />
      )}

      {/* Mode Selection */}
      {page === "mode" && (
        <ModeSelection
          onSelectMode={handleModeSelect}
        />
      )}

      {/* Game Screen */}
      {page === "game" && (
        <>
          <GameScreen
            mode={mode}
            score={score}
            setScore={setScore}
            coins={coins}
            setCoins={setCoins}
            level={level}
            setLevel={setLevel}
            onGameOver={handleGameOver}
          />

          <Achievements score={score} />
        </>
      )}

      {/* Game Over Screen */}
      {page === "gameover" && (
        <>
          <GameOver
            score={score}
            coins={coins}
            level={level}
            onPlayAgain={playAgain}
          />

          <Leaderboard
            currentScore={score}
          />
        </>
      )}

    </div>
  );
}

export default App;