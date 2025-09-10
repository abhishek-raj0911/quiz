import React from 'react';

function Result({ score, totalQuestions }) {
  return (
    <div className="result">
      <h2>Your Score</h2>
      <p>
        You scored {score} out of {totalQuestions}.
      </p>
      <p>
        {score / totalQuestions > 0.5 ? 'Great job!' : 'Better luck next time!'}
      </p>
    </div>
  );
}

export default Result;