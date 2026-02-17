import { useState, useEffect } from "react";
import "../Quiz.css";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const allQuestions = [
    {
      question: "Capital of India?",
      options: ["Mumbai", "Delhi", "Pune", "Goa"],
      answer: "Delhi",
    },
    {
      question: "2 + 2 = ?",
      options: ["2", "3", "4", "5"],
      answer: "4",
    },
    {
      question: "React is a ____?",
      options: ["Database", "Library", "Language", "Browser"],
      answer: "Library",
    },
    {
      question: "HTML stands for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Tool Multi Language",
        "Home Tool Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "CSS is used for?",
      options: ["Styling", "Programming", "Database", "Server"],
      answer: "Styling",
    },
    {
      question: "What is JavaScript primarily used for?",
      options: ["Styling", "Interactivity", "Database", "Networking"],
      answer: "Interactivity",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote Romeo and Juliet?",
      options: [
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
        "Charles Dickens",
      ],
      answer: "William Shakespeare",
    },
    {
      question: "What is the largest ocean on Earth?",
      options: [
        "Atlantic Ocean",
        "Indian Ocean",
        "Pacific Ocean",
        "Arctic Ocean",
      ],
      answer: "Pacific Ocean",
    },
    {
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Advanced Programming Integration",
        "Application Process Integration",
        "Automatic Program Interface",
      ],
      answer: "Application Programming Interface",
    },
    {
      question: "Which country has the most population?",
      options: ["India", "USA", "Indonesia", "Pakistan"],
      answer: "India",
    },
    {
      question: "What year did World War II end?",
      options: ["1943", "1944", "1945", "1946"],
      answer: "1945",
    },
    {
      question: "What is the chemical symbol for Gold?",
      options: ["Go", "Gd", "Au", "Ag"],
      answer: "Au",
    },
    {
      question:
        "Which programming language is known as the language of the web?",
      options: ["Python", "Java", "JavaScript", "C++"],
      answer: "JavaScript",
    },
    {
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      answer: "O(log n)",
    },
  ];

  // Shuffle and select 5 random questions on mount
  useEffect(() => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled.slice(0, 5));
  }, []);

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let newScore = 0;

    quizQuestions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        newScore++;
      }
    });

    setScore(newScore);
    setShowResult(true);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setShowResult(false);
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled.slice(0, 5));
  };

  if (quizQuestions.length === 0) {
    return <div className="quiz-container">Loading...</div>;
  }

  // RESULT SCREEN
  if (showResult) {
    return (
      <div className="quiz-container result-container">
        <div className="result-box">
          <h2 className="result-title">Quiz Finished 🎉</h2>
          <div className="score-display">
            <h3>Your Score</h3>
            <div className="score-circle">
              <span className="score-number">{score}</span>
              <span className="score-total">/ {quizQuestions.length}</span>
            </div>
          </div>
          <p className="score-percentage">
            {Math.round((score / quizQuestions.length) * 100)}% Correct
          </p>
          <button className="restart-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h2 className="quiz-title">🎯 Quiz App</h2>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
          }}
        ></div>
      </div>

      <div className="question-counter">
        Question {currentQuestion + 1} of {quizQuestions.length}
      </div>

      <h3 className="question">{quizQuestions[currentQuestion].question}</h3>

      <ul className="options">
        {quizQuestions[currentQuestion].options.map((option, index) => (
          <li
            key={index}
            className={
              answers[currentQuestion] === option ? "option selected" : "option"
            }
            onClick={() =>
              setAnswers({
                ...answers,
                [currentQuestion]: option,
              })
            }
          >
            <span className="option-label">
              {String.fromCharCode(65 + index)}.
            </span>
            {option}
          </li>
        ))}
      </ul>

      <div className="button-group">
        <button
          className="btn btn-secondary"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          ← Previous
        </button>

        {currentQuestion < quizQuestions.length - 1 ? (
          <button className="btn btn-primary" onClick={handleNext}>
            Next →
          </button>
        ) : (
          <button className="btn btn-submit" onClick={handleSubmit}>
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}

export default Quiz;
