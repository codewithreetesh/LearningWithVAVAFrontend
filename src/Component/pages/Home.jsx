// src/components/pages/Home.js
import React from "react";
import Layout from "../Common/Layout";
import { Typewriter } from "react-simple-typewriter";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "../Css/Home.css";
import vimalImg from "../../assets/Images/2.jpg";
import Img2 from "../../assets/Images/3.jpg";
import Img3 from "../../assets/Images/4.jpg";
import Img4 from "../../assets/Images/5.jpg";
import Img5 from "../../assets/Images/5.jpg";


import ScrollToTopButton from "../../Component/pages/ScrollToTop";
import AutoSlider from "../pages/AutoSlider";

import { useNavigate } from "react-router-dom";

const Home = () => {
  return (
    <Layout>
      <div className="home-wrapper">
        {/* Hero Section */}
        //
        <section className="hero-section text-center text-white py-5 bg-dark">
          {/* <Container> */}
            <h1
              className="mb-3"
              style={{ fontSize: "2.5rem", fontWeight: "bold", color: "yellow" }}
            >
              <Typewriter
                words={["Welcome to VAVA"]}
                loop={0} // 0 means infinite loop
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </h1>
            <p className="lead">
              Learn anything from Class 9 to PhD, anytime, anywhere.
            </p>
            <Button vari ant="light" href="/courses" className="mt-3">
              Explore Courses
            </Button>
          {/* </Container> */}
        </section>

        <section className="auto-slider">

          <AutoSlider/>
        </section>
        {/* Courses/Features Section */}
        <section className="card-section py-5">
          <Container>
            <h2 className="text-center mb-5">Top Faculty</h2>
            <Row>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
            </Row>
            <Row>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="course-card h-100">
                  <div className="card-img-half">
                    <img
                      src={Img5}
                      alt="course"
                      className="img-fluid w-100 h-100"
                    />
                  </div>
                  <div className="card-content-half p-3">
                    <Card.Title>Vimal Kumar Gupta (Class 9–12)</Card.Title>
                    <Card.Text>
                      Conceptual videos, diagrams, and practice sets for high
                      school students.
                    </Card.Text>
                    <Button variant="primary">View More</Button>
                  </div>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>
      </div>
      <ScrollToTopButton />
    </Layout>

  );
};

export default Home;
