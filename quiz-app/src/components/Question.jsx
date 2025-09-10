import React from 'react';

function Question({ questionText, answerOptions, onAnswerSelected }) {
  return (
    <div className="question-container">
      <h2>{questionText}</h2>
      <ul>
        {answerOptions.map((option, index) => (
          <li key={index} onClick={() => onAnswerSelected(option)}>
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;