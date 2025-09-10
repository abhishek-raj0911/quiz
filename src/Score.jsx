import React from 'react';

function Score({ score, total, onHome }) {
  return (
    <div className="score-section">
      <h2>Your Score: {score} / {total}</h2>
      <button onClick={onHome}>Go Home</button>
    </div>
  );
}

export default Score;