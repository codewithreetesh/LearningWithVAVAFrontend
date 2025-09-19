import React from "react";
import "../Css/QuestionBox.css";

const CBTQuestionBox = ({ questions, answers, onQuestionClick }) => {
  return (
    <div className="cbt-qbox-card">
      <div className="cbt-qbox-header">Questions</div>
      <div className="cbt-qbox-body">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            className={`cbt-qbox-btn ${answers[q.id] ? "cbt-qbox-answered" : ""}`}
            onClick={() => onQuestionClick(idx)}
          >
            {q.id}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CBTQuestionBox;
