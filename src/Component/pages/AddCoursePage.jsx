import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Badge } from "react-bootstrap";
import { 
  FaUserGraduate, 
  FaBook, 
  FaCalendarCheck, 
  FaClipboardList 
} from "react-icons/fa";
import "../Css/StudentDashboard.css";

const AddCoursePage = () => {
  const [activeForm, setActiveForm] = useState(null);

  // Dummy data for dropdowns
  const courses = ["Course 1", "Course 2", "Course 3"];
  const subjects = ["Subject A", "Subject B"];
  const chapters = ["Chapter X", "Chapter Y", "Chapter Z"];

  const [selectedChapters, setSelectedChapters] = useState([]);

  const handleCardClick = (formType) => {
    setActiveForm(formType);
  };

  const handleChapterSelect = (e) => {
    const value = e.target.value;
    if (value && !selectedChapters.includes(value)) {
      setSelectedChapters([...selectedChapters, value]);
    }
  };

  const handleRemoveChapter = (chapter) => {
    setSelectedChapters(selectedChapters.filter((c) => c !== chapter));
  };

  return (
    <Container fluid>
      {/* Cards Section */}
      <Row className="g-4 align-items-stretch mb-4">
        <Col md={3} sm={6} className="d-flex">
          <Card 
            className="student-card profile flex-fill" 
            onClick={() => handleCardClick("course")} 
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="card-body-flex">
              <FaUserGraduate size={40} className="card-icon" />
              <Card.Text>Add a new course</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="d-flex">
          <Card 
            className="student-card my-courses flex-fill" 
            onClick={() => handleCardClick("subject")} 
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="card-body-flex">
              <FaBook size={40} className="card-icon" />
              <Card.Text>Add a new subject</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="d-flex">
          <Card 
            className="student-card attendance flex-fill" 
            onClick={() => handleCardClick("chapter")} 
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="card-body-flex">
              <FaCalendarCheck size={40} className="card-icon" />
              <Card.Text>Add a new chapter</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="d-flex">
          <Card 
            className="student-card assignments flex-fill" 
            onClick={() => handleCardClick("video")} 
            style={{ cursor: "pointer" }}
          >
            <Card.Body className="card-body-flex">
              <FaClipboardList size={40} className="card-icon" />
              <Card.Text>Upload a new video</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Dynamic Form Section */}

      {activeForm === "course" && (
        <Card className="p-4">
          <h4>Add Course</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Select Subject</Form.Label>
              <Form.Select>
                {subjects.map((s, i) => (
                  <option key={i}>{s}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course Name</Form.Label>
              <Form.Control type="text" placeholder="Enter course name" />
            </Form.Group>
            <Button variant="primary">Save Course</Button>
          </Form>
        </Card>
      )}

      {activeForm === "subject" && (
        <Card className="p-4">
          <h4>Add Subject</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Subject Name</Form.Label>
              <Form.Control type="text" placeholder="Enter subject name" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" placeholder="Enter subject description" />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Select Chapters</Form.Label>
              <Form.Select onChange={handleChapterSelect} defaultValue="">
                <option value="" disabled>Select a chapter</option>
                {chapters.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* Display selected chapters */}
            <div className="mb-3">
              {selectedChapters.map((chapter, idx) => (
                <Badge
                  key={idx}
                  bg="secondary"
                  style={{ marginRight: "5px", cursor: "pointer", fontSize: "0.9rem" }}
                  onClick={() => handleRemoveChapter(chapter)}
                >
                  {chapter} &times;
                </Badge>
              ))}
            </div>

            <Button variant="primary">Save Subject</Button>
          </Form>
        </Card>
      )}

      {activeForm === "chapter" && (
        <Card className="p-4">
          <h4>Add Chapter</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter chapter name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" placeholder="Enter chapter title" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" placeholder="Enter chapter description" />
            </Form.Group>
            <Button variant="primary">Save Chapter</Button>
          </Form>
        </Card>
      )}

      {activeForm === "video" && (
        <Card className="p-4">
          <h4>Add Video</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Select Chapter</Form.Label>
              <Form.Select>
                {chapters.map((ch, i) => (
                  <option key={i}>{ch}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Upload Video</Form.Label>
              <Form.Control type="file" accept="video/*" />
            </Form.Group>
            <Button variant="primary">Upload Video</Button>
          </Form>
        </Card>
      )}
    </Container>
  );
};

export default AddCoursePage;
