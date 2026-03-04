import React, { useState, useEffect } from "react";
import QuestionCard from "./components/QuestionCard";
import Result from "./components/Result";
import "./App.css";

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timer, setTimer] = useState(15); // 15 seconds per question
  const [loading, setLoading] = useState(true);

  // Fetch questions from Open Trivia API
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
        const data = await res.json();

        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers, q.correct_answer];
          // Randomize options
          for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
          }
          return {
            question: q.question,
            answer: q.correct_answer,
            options,
          };
        });
        setQuestions(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (showResult || loading) return;

    if (timer === 0) {
      handleAnswer(null); // Time's up
      return;
    }

    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, showResult, loading]);

  useEffect(() => {
    setProgress(((currentQuestion) / questions.length) * 100);
    setTimer(15); // Reset timer on new question
  }, [currentQuestion, questions.length]);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
      setProgress(100);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setProgress(0);
    setTimer(15);
    setLoading(true);
    // Re-fetch questions
    fetch("https://opentdb.com/api.php?amount=10&type=multiple")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers, q.correct_answer];
          for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
          }
          return {
            question: q.question,
            answer: q.correct_answer,
            options,
          };
        });
        setQuestions(formatted);
        setLoading(false);
      });
  };

  if (loading) return <div className="body"><div className="glassCard"><h2 className="title">Loading Quiz...</h2></div></div>;

  return (
    <div className="body">
      <div className="glassCard">
        <h1 className="title">Quiz App</h1>

        {!showResult && (
          <>
            <div className="progressBarContainer">
              <div className="progressBar" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="timer">Time Left: {timer}s</p>
          </>
        )}

        {showResult ? (
          <Result score={score} total={questions.length} restartQuiz={restartQuiz} />
        ) : (
          <QuestionCard
            questionData={questions[currentQuestion]}
            currentQuestion={currentQuestion}
            totalQuestions={questions.length}
            handleAnswer={handleAnswer}
          />
        )}
      </div>
    </div>
  );
}

export default App;
