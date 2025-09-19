import React, { useState } from "react";
import { Container, Row, Col, ListGroup, Button, Collapse } from "react-bootstrap";
import "../Css/CourseDetail.css";
import StudentLayout from "./StudentLayout";

const CourseDetail = () => {
  const course = {
    id: 1,
    title: "React for Beginners",
    description: "Learn React from scratch with hands-on projects.",
    topics: [
      {
        id: 1,
        title: "Introduction to React",
        subtopics: [
          { id: 1, title: "What is React?", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
          { id: 2, title: "Setting up Environment", video: "https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4" },
        ],
      },
      {
        id: 2,
        title: "React Components",
        subtopics: [
          { id: 1, title: "Functional Components", video: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" },
          { id: 2, title: "Class Components", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
        ],
      },
      {
        id: 3,
        title: "State and Props",
        subtopics: [
          { id: 1, title: "State Basics", video: "https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4" },
          { id: 2, title: "Props Usage", video: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4" },
        ],
      },
    ],
  };

  const [selectedTopicIndex, setSelectedTopicIndex] = useState(0);
  const [selectedSubIndex, setSelectedSubIndex] = useState(0);
  const [expandedTopics, setExpandedTopics] = useState([]);

  const selectedSubtopic = course.topics[selectedTopicIndex].subtopics[selectedSubIndex];

  const toggleTopic = (index) => {
    if (expandedTopics.includes(index)) {
      setExpandedTopics(expandedTopics.filter((i) => i !== index));
    } else {
      setExpandedTopics([...expandedTopics, index]);
    }
  };

  const nextVideo = () => {
    const subs = course.topics[selectedTopicIndex].subtopics;
    if (selectedSubIndex < subs.length - 1) {
      setSelectedSubIndex(selectedSubIndex + 1);
    } else if (selectedTopicIndex < course.topics.length - 1) {
      setSelectedTopicIndex(selectedTopicIndex + 1);
      setSelectedSubIndex(0);
    }
  };

  const prevVideo = () => {
    if (selectedSubIndex > 0) {
      setSelectedSubIndex(selectedSubIndex - 1);
    } else if (selectedTopicIndex > 0) {
      const prevSubs = course.topics[selectedTopicIndex - 1].subtopics;
      setSelectedTopicIndex(selectedTopicIndex - 1);
      setSelectedSubIndex(prevSubs.length - 1);
    }
  };

  return (
    <StudentLayout>
      <Container className="cd-container mt-4">
        <h2 className="cd-course-title">{course.title}</h2>
        <p className="cd-course-description">{course.description}</p>
        <Row>
          <Col md={8}>
            <div className="cd-video-container mb-3">
              <video
                key={selectedSubtopic.video}
                width="100%"
                height="400"
                controls
                muted={false}
              >
                <source src={selectedSubtopic.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="cd-nav-buttons mb-3">
              <Button variant="primary" className="me-2" onClick={prevVideo}>Previous</Button>
              <Button variant="primary" onClick={nextVideo}>Next</Button>
            </div>
          </Col>

          <Col md={4}>
            <h5 className="cd-sidebar-title">All Topics</h5>
            <ListGroup>
              {course.topics.map((topic, tIndex) => (
                <React.Fragment key={topic.id}>
                  <ListGroup.Item
                    action
                    onClick={() => toggleTopic(tIndex)}
                    className="cd-topic-header"
                  >
                    {topic.title} {expandedTopics.includes(tIndex) ? "▾" : "▸"}
                  </ListGroup.Item>

                  <Collapse in={expandedTopics.includes(tIndex)}>
                    <div className="cd-subtopic-container">
                      {topic.subtopics.map((sub, sIndex) => (
                        <ListGroup.Item
                          key={sub.id}
                          action
                          className={`cd-subtopic-item ${tIndex === selectedTopicIndex && sIndex === selectedSubIndex ? 'cd-active-subtopic' : ''}`}
                          onClick={() => {
                            setSelectedTopicIndex(tIndex);
                            setSelectedSubIndex(sIndex);
                          }}
                        >
                          {sub.title}
                        </ListGroup.Item>
                      ))}
                    </div>
                  </Collapse>
                </React.Fragment>
              ))}
            </ListGroup>
          </Col>
        </Row>
      </Container>
    </StudentLayout>
  );
};

export default CourseDetail;
