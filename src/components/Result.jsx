import React from "react";

function Result({ score, total, restartQuiz }) {
  return (
    <div className="quizCard">
      <h2>Quiz Completed!</h2>
      <p>Your Score: {score} / {total}</p>
      <button onClick={restartQuiz}>Restart Quiz</button>
    </div>
  );
}

export default Result;
