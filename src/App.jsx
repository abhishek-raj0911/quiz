import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import './App.css';
import questions from './QuestionBank';
import Question from './Question';
import Score from './Score';

function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(Array(questions.length).fill(null));
  const [timer, setTimer] = useState(30);
  const [showScore, setShowScore] = useState(false);

  useEffect(() => {
    if (showScore) return;
    if (timer === 0) {
      handleNext();
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, showScore]);

  useEffect(() => {
    setTimer(30);
  }, [current]);

  const handleLogoClick = () => {
    setCurrent(0);
    setShowScore(false);
    setTimer(30);
  };

  const handleOptionClick = (idx) => {
    const updated = [...selected];
    updated[current] = idx;
    setSelected(updated);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const handleSubmit = () => {
    setShowScore(true);
  };

  const score = selected.reduce(
    (acc, sel, idx) =>
      sel !== null && questions[idx].options[sel] === questions[idx].answer
        ? acc + 1
        : acc,
    0
  );

  return (
    <div className="app-container">
      <div className="header">
        <img
          src={reactLogo}
          className="logo"
          alt="React logo"
          style={{ cursor: 'pointer' }}
          onClick={handleLogoClick}
        />
        <h1>React Quiz App</h1>
      </div>
      {showScore ? (
        <Score score={score} total={questions.length} onHome={handleLogoClick} />
      ) : (
        <div className="quiz-section">
          <div className="timer">Time Left: {timer}s</div>
          <Question
            question={questions[current].question}
            options={questions[current].options}
            selected={selected[current]}
            onOptionClick={handleOptionClick}
          />
          <div className="controls">
            <button onClick={handlePrev} disabled={current === 0}>
              Previous
            </button>
            <button
              onClick={handleSubmit}
              disabled={selected[current] === null}
            >
              Submit
            </button>
            <button
              onClick={handleNext}
              disabled={current === questions.length - 1}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
