import React from "react";
import { Container, Card, Button } from "react-bootstrap";
import StudentLayout from "./StudentLayout";
import "../Css/MyCourses.css";
import { useNavigate } from "react-router-dom";



const courses = [
  {
    id: 1,
    title: "Mathematics",
    description: "Learn algebra, calculus, and more.",
    thumbnail: "https://via.placeholder.com/600x250",
    progress: 75,
    lessons: 12,
    duration: "5h 30m",
  },
  {
    id: 2,
    title: "Physics",
    description: "Understand the laws of motion and energy.",
    thumbnail: "https://via.placeholder.com/600x250",
    progress: 50,
    lessons: 8,
    duration: "4h 15m",
  },
  {
    id: 3,
    title: "Chemistry",
    description: "Explore chemical reactions and compounds.",
    thumbnail: "https://via.placeholder.com/600x250",
    progress: 30,
    lessons: 10,
    duration: "3h 40m",
  },
  {
    id: 4,
    title: "Biology",
    description: "Study living organisms and their ecosystems.",
    thumbnail: "https://via.placeholder.com/600x250",
    progress: 60,
    lessons: 14,
    duration: "6h 20m",
  },
];

const MyCourses = () => {
    const navigate = useNavigate();
  return (
    <StudentLayout>
      <div className="my-courses-page">
        <Container>
          <h2 className="page-title text-center mb-5">My Courses</h2>

          {courses.map((course) => (
            <Card className="course-card mb-4 shadow" key={course.id}>
              <div className="course-horizontal-wrapper">
                {/* Thumbnail */}
                <div className="course-img-wrapper">
                  <Card.Img
                    variant="top"
                    src={course.thumbnail}
                    alt={course.title}
                    className="course-thumbnail"
                  />
                </div>

                {/* Content */}
                <Card.Body className="course-content">
                  <Card.Title className="course-title">{course.title}</Card.Title>
                  <Card.Text className="course-description">{course.description}</Card.Text>

                  <div className="course-meta mb-2">
                    <span>{course.lessons} Lessons</span> | <span>{course.duration}</span>
                  </div>

                  <div className="progress mb-3">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${course.progress}%` }}
                    >
                      {course.progress}%
                    </div>
                  </div>

                  <Button
  variant="success"
  onClick={() => navigate(`/CourseDetail/${course.id}`)}
>
  Go to Course
</Button>
                </Card.Body>
              </div>
            </Card>
          ))}
        </Container>
      </div>
    </StudentLayout>
  );
};

export default MyCourses;
