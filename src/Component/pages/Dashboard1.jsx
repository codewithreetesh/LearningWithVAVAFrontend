import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
//import Calendar from "react-calendar";
//import "react-calendar/dist/Calendar.css"; // Calendar styling
import "../Css/Dashboard1.css"; // Optional custom styles

const Dashboard = () => {
  const [date, setDate] = React.useState(new Date());

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4"></h2>

      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center custom-card">
            <Card.Body>
              <Card.Title>Students</Card.Title>
              <Card.Text className="display-6">120</Card.Text>
              <button
                className="btn btn-light btn-sm mt-3"
                onClick={() => alert("Show student details here")}
              >
                More Info
              </button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center custom-card">
            <Card.Body>
              <Card.Title>Courses</Card.Title>
              <Card.Text className="display-6">120</Card.Text>
              <button
                className="btn btn-light btn-sm mt-3"
                onClick={() => alert("Show student details here")}
              >
                More Info
              </button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center custom-card">
            <Card.Body>
              <Card.Title>Marks</Card.Title>
              <Card.Text className="display-6">120</Card.Text>
              <button
                className="btn btn-light btn-sm mt-3"
                onClick={() => alert("Show student details here")}
              >
                More Info
              </button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center custom-card">
            <Card.Body>
              <Card.Title>Unit</Card.Title>
              <Card.Text className="display-6">120</Card.Text>
              <button
                className="btn btn-light btn-sm mt-3"
                onClick={() => alert("Show student details here")}
              >
                More Info
              </button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
