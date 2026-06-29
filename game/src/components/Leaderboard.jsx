import React, { useEffect, useState } from "react";

function Leaderboard({ currentScore }) {

  const [scores, setScores] = useState([]);

  useEffect(() => {

    const savedScores =
      JSON.parse(
        localStorage.getItem("leaderboard")
      ) || [];

    if (
      currentScore &&
      currentScore > 0
    ) {

      const updatedScores = [
        ...savedScores,
        {
          score: currentScore,
          date:
            new Date().toLocaleDateString(),
        },
      ];

      updatedScores.sort(
        (a, b) => b.score - a.score
      );

      const top10 =
        updatedScores.slice(0, 10);

      localStorage.setItem(
        "leaderboard",
        JSON.stringify(top10)
      );

      setScores(top10);

    } else {

      setScores(savedScores);

    }

  }, [currentScore]);

  return (
    <div className="leaderboard-container">

      <h2 className="leaderboard-title">
        🏆 Leaderboard
      </h2>

      {scores.length === 0 ? (
        <p>No Scores Yet</p>
      ) : (

        <table className="leaderboard-table">

          <thead>
            <tr>
              <th>Rank</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            {scores.map(
              (item, index) => (
                <tr key={index}>
                  <td>
                    #{index + 1}
                  </td>

                  <td>
                    {item.score}
                  </td>

                  <td>
                    {item.date}
                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default Leaderboard;