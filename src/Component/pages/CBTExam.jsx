import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import QuestionCard from "./QuestionCard";
import QuestionBox from "./QuestionBox";
import "../Css/CBTExam.css";


const questionsData = [
  { id: 1, questionText: "What is 2 + 2?", options: ["2", "3", "4", "5"] },
  { id: 2, questionText: "What is capital of India?", options: ["Delhi", "Mumbai", "Kolkata", "Chennai"] },
  { id: 3, questionText: "What is React?", options: ["Library", "Framework", "Language", "IDE"] },
  { id: 4, questionText: "Which planet is closest to Sun?", options: ["Earth", "Venus", "Mercury", "Mars"] },
];

const CBTExam = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(5); // 1 minute for demo
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleNext = () => {
    if (currentIndex < questionsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentIndex(index);
  };

  const handleOptionSelect = (questionId, option) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  // Jab time finish ho jaye -> popup open karo
  useEffect(() => {
    if (timeLeft === 0) {
      setShowPopup(true);
    }
  }, [timeLeft]);

  const handleSubmit = () => {
    console.log("Submitted Answers:", answers);
    setShowPopup(false);
    // yaha backend ko call karke answers bhej sakte ho
  };

  return (
    <Container fluid>
      <Row>
        {/* Left: Question Card */}
        <Col md={8}>
          <h4 className="mb-3">⏳ Time Left: {formatTime(timeLeft)}</h4>
          <QuestionCard
            question={questionsData[currentIndex]}
            selectedOption={answers[questionsData[currentIndex].id]}
            onOptionSelect={handleOptionSelect}
          />
          <div className="mt-3">
            <Button variant="secondary" onClick={handlePrev} disabled={currentIndex === 0}>
              Previous
            </Button>{" "}
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={currentIndex === questionsData.length - 1}
            >
              Next
            </Button>
          </div>
        </Col>

        {/* Right: Question Box */}
        <Col md={4}>
          <QuestionBox
            questions={questionsData}
            answers={answers}
            onQuestionClick={handleQuestionClick}
          />
        </Col>
      </Row>

           {/* Time up popup modal */}
      <Modal show={showPopup} backdrop="static" keyboard={false} centered>
        <Modal.Header
          style={{
            background: "linear-gradient(135deg, #ff6a00, #ee0979)",
            color: "white",
          }}
        >
          <Modal.Title className="w-100 text-center">
            ⏰ Time's Up!
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="text-center">
          <h5 className="mb-3">Your exam time is over ⌛</h5>
          <p className="text-muted">
            You have attempted <b>{Object.keys(answers).length}</b> out of{" "}
            <b>{questionsData.length}</b> questions.
          </p>
          <div
            style={{
              fontSize: "40px",
              margin: "15px 0",
              color: "#ff5722",
              animation: "pulse 1.5s infinite",
            }}
          >
            📝
          </div>
          <p>Please click below to submit your answers.</p>
        </Modal.Body>

        <Modal.Footer className="d-flex justify-content-center">
          <Button
            variant="success"
            size="lg"
            style={{
              borderRadius: "30px",
              padding: "10px 30px",
              fontWeight: "bold",
            }}
            onClick={handleSubmit}
          >
            ✅ Submit Exam
          </Button>
        </Modal.Footer>
      </Modal>

    </Container>
  );
};

export default CBTExam;
