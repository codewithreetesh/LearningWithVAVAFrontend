import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaUserGraduate, FaBook, FaCalendarCheck, FaChartLine, FaClipboardList, FaTasks, FaAward, FaBell } from "react-icons/fa";
import StudentLayout from "./StudentLayout";
import { useNavigate } from "react-router-dom";
import "../Css/StudentDashboard.css";

const StudentDashboard = () => {
  const navigate = useNavigate();

  // ✅ define handleCardClick
  const handleCardClick = (path) => {
    navigate(path); // same tab me navigate
  };

  return (
    <StudentLayout>
      <Container fluid>
        <div className="student-dashboard-header text-center">
          <h2>Welcome Back, Reetesh!</h2>
          <p>Here’s your personalized student performance overview</p>
        </div>

        <Row className="g-4 align-items-stretch">
          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card profile flex-fill" onClick={() => handleCardClick("/profile")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaUserGraduate size={40} className="card-icon" />
                <Card.Title>My Profile</Card.Title>
                <Card.Text className="count">View</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card my-courses flex-fill" onClick={() => handleCardClick("/Mycourses")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaBook size={40} className="card-icon" />
                <Card.Title>My Courses</Card.Title>
                <Card.Text className="count">08</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card attendance flex-fill" onClick={() => handleCardClick("/attendance")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaCalendarCheck size={40} className="card-icon" />
                <Card.Title>Attendance</Card.Title>
                <Card.Text className="count">95%</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card assignments flex-fill" onClick={() => handleCardClick("/assignments")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaClipboardList size={40} className="card-icon" />
                <Card.Title>Assignments</Card.Title>
                <Card.Text className="count">12</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 align-items-stretch mt-3">
          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card tests flex-fill" onClick={() => handleCardClick("/tests")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaTasks size={40} className="card-icon" />
                <Card.Title>Tests</Card.Title>
                <Card.Text className="count">05</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card awards flex-fill" onClick={() => handleCardClick("/awards")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaAward size={40} className="card-icon" />
                <Card.Title>Awards</Card.Title>
                <Card.Text className="count">03</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card notifications flex-fill" onClick={() => handleCardClick("/notifications")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaBell size={40} className="card-icon" />
                <Card.Title>Notifications</Card.Title>
                <Card.Text className="count">07</Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3} sm={6} className="d-flex">
            <Card className="student-card Data flex-fill" onClick={() => handleCardClick("/data")} style={{ cursor: "pointer" }}>
              <Card.Body className="card-body-flex">
                <FaChartLine size={40} className="card-icon" />
                <Card.Title>Data</Card.Title>
                <Card.Text className="count">80%</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </StudentLayout>
  );
};

export default StudentDashboard;
