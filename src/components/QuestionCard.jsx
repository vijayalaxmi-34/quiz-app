import React from "react";

function QuestionCard({ questionData, currentQuestion, totalQuestions, handleAnswer }) {
  return (
    <div className="quizCard">
      <h2>Question {currentQuestion + 1} of {totalQuestions}</h2>
      <p className="question">{questionData.question}</p>
      <div className="options">
        {questionData.options.map((option, index) => (
  <button key={index} onClick={() => handleAnswer(option)}>
    {index + 1}. {option}
  </button>
))}

      </div>
    </div>
  );
}

export default QuestionCard;
