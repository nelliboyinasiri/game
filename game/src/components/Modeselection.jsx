import React from "react";

function ModeSelection({ onSelectMode }) {
  const modes = [
    {
      name: "Multiplication",
      icon: "✖",
      value: "multiply",
      color: "#ef4444",
    },
    {
      name: "Addition",
      icon: "➕",
      value: "add",
      color: "#22c55e",
    },
    {
      name: "Subtraction",
      icon: "➖",
      value: "subtract",
      color: "#f59e0b",
    },
    {
      name: "Division",
      icon: "➗",
      value: "divide",
      color: "#3b82f6",
    },
  ];

  return (
    <div className="mode-page">

      <h1 className="mode-title">
        Select Game Mode
      </h1>

      <div className="mode-grid">

        {modes.map((mode) => (
          <div
            key={mode.value}
            className="mode-card"
            style={{
              borderTop: `6px solid ${mode.color}`,
            }}
            onClick={() =>
              onSelectMode(mode.value)
            }
          >
            <div className="mode-icon">
              {mode.icon}
            </div>

            <h2>{mode.name}</h2>

            <p>
              Practice your {mode.name}
              skills and earn rewards.
            </p>

            <button
              className="play-btn"
            >
              Play Now
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ModeSelection;