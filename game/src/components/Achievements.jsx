import React, { useEffect, useState } from "react";

function Achievements({ score }) {

  const [unlocked, setUnlocked] = useState([]);

  useEffect(() => {

    let badges = [];

    if (score >= 10) {
      badges.push("🥉 Score 10");
    }

    if (score >= 25) {
      badges.push("🥈 Score 25");
    }

    if (score >= 50) {
      badges.push("🥇 Score 50");
    }

    if (score >= 100) {
      badges.push("👑 Score 100");
    }

    setUnlocked(badges);

    localStorage.setItem(
      "achievements",
      JSON.stringify(badges)
    );

  }, [score]);

  return (
    <div className="achievement-container">

      <h2 className="achievement-title">
        🏅 Achievements
      </h2>

      <div className="achievement-grid">

        <div
          className={`achievement-card ${
            score >= 10 ? "unlocked" : ""
          }`}
        >
          <h3>🥉</h3>
          <p>Score 10</p>
        </div>

        <div
          className={`achievement-card ${
            score >= 25 ? "unlocked" : ""
          }`}
        >
          <h3>🥈</h3>
          <p>Score 25</p>
        </div>

        <div
          className={`achievement-card ${
            score >= 50 ? "unlocked" : ""
          }`}
        >
          <h3>🥇</h3>
          <p>Score 50</p>
        </div>

        <div
          className={`achievement-card ${
            score >= 100 ? "unlocked" : ""
          }`}
        >
          <h3>👑</h3>
          <p>Score 100</p>
        </div>

      </div>

      <div className="achievement-list">

        {unlocked.length > 0 ? (
          unlocked.map((badge, index) => (
            <div
              key={index}
              className="badge-item"
            >
              ✅ {badge}
            </div>
          ))
        ) : (
          <p>No Achievements Yet</p>
        )}

      </div>

    </div>
  );
}

export default Achievements;