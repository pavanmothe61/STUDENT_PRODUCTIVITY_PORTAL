import { useState } from 'react';
import './QuizModal.css';

const questions = [
  {
    question: "What is the unit of force?",
    options: ["Newton", "Joule", "Watt", "Pascal"],
    answer: "Newton"
  },
  {
    question: "What is the speed of light in a vacuum?",
    options: ["3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^5 m/s", "3 x 10^4 m/s"],
    answer: "3 x 10^8 m/s"
  },
  {
    question: "Which of the following is a scalar quantity?",
    options: ["Velocity", "Force", "Speed", "Acceleration"],
    answer: "Speed"
  }
];

function QuizModal({ isOpen, onClose }) {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  if (!isOpen) return null;

  const handleChange = (questionIndex, option) => {
    setAnswers({ ...answers, [questionIndex]: option });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let currentScore = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        currentScore++;
      }
    });
    setScore(currentScore);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Physics Exam Prep Quiz</h2>
        {score === null ? (
          <form onSubmit={handleSubmit}>
            {questions.map((q, index) => (
              <div key={index} className="quiz-question">
                <p>{q.question}</p>
                {q.options.map((option, optIndex) => (
                  <label key={optIndex} className="quiz-option">
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => handleChange(index, option)}
                      required
                    />
                    {option}
                  </label>
                ))}
              </div>
            ))}
            <div className="modal-actions">
              <button type="submit" className="btn-primary">Submit</button>
              <button type="button" onClick={onClose} className="btn-danger">Cancel</button>
            </div>
          </form>
        ) : (
          <div className="quiz-result">
            <h3>Your Score: {score} / {questions.length}</h3>
            <button onClick={() => { setScore(null); setAnswers({}); onClose(); }} className="btn-primary">Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizModal;
