import React from "react";
import { Card, ListGroup } from "react-bootstrap";
import "../Css/ExamQuestionCard.css"; // alag CSS file import kiya

const ExamQuestionCard = ({ question, selectedOption, onOptionSelect }) => {
  return (
    <Card className="eqc-card">
      <Card.Body>
        <Card.Title className="eqc-title">
          Q{question.id}: {question.questionText}
        </Card.Title>
        <ListGroup variant="flush" className="eqc-options">
          {question.options.map((opt, idx) => (
            <ListGroup.Item
              key={idx}
              action
              className={`eqc-option-item ${
                selectedOption === opt ? "eqc-option-selected" : ""
              }`}
              onClick={() => onOptionSelect(question.id, opt)}
            >
              {opt}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default ExamQuestionCard;
