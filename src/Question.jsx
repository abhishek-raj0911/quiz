import React from 'react';

function Question({ question, options, selected, onOptionClick }) {
  return (
    <div className="question">
      <h2>{question}</h2>
      <ul>
        {options.map((opt, idx) => (
          <li key={idx}>
            <button
              className={selected === idx ? 'selected' : ''}
              onClick={() => onOptionClick(idx)}
            >
              {opt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Question;