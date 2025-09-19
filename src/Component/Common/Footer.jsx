import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css"; // Custom footer styles
import logo from "../../assets/Images/1.png"; // Correct path here

import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="custom-footer text-white">
      <Row className="py-4">
        <Col md={4}>
          <img
            src={logo}
            alt="VAVA LMS Logo"
            style={{ width: "60px", height: "60px", marginRight: "10px" }}
          />
          <h6>
            <FaPhone style={{ marginRight: "8px" }} />
            9808885514
          </h6>
          <a href="mailto:kumarreetesh9799@gmail.com" className="email-link">
            <FaEnvelope style={{ marginRight: "8px", color: "#dc3545" }} />
            kumarreetesh9799@gmail.com
          </a>{" "}
          <br />
          <br />
          <p>
            Trans Yamuna Colony
            <br />
            Agra 282006
            <br />
            Uttar Pradesh
            <br />
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <a
              href="https://www.youtube.com/@-vava"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube
                style={{ height: "35px", width: "35px", color: "red" }}
              />
            </a>

            <a
              href="https://www.instagram.com/your_username"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram
                style={{
                  marginRight: "8px",
                  height: "35px",
                  width: "35px",
                  color: "#C13584",
                }}
              />
            </a>
            <a
              href="https://www.linkedin.com/in/your_username"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin
                style={{ height: "35px", width: "35px", color: "#0077B5" }}
              />
            </a>

            <a
              href="https://www.youtube.com/@-vava"
              rel="noopener noreferrer"
              target="_blank"
            >
              <FaTwitter
                style={{ height: "35px", width: "35px", color: "skyblue" }}
              />
            </a>
          </div>
        </Col>
        <Col md={4}>
          <h5>Quick Links</h5>
          <ul className="list-unstyled">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/Courses">Courses</a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </Col>
        <Col md={4}>
          <h5>Follow Us</h5>
          <div className="social-icons">
            <a href="#facebook">
              <i className="fab fa-facebook-f"></i>Privacy Policy
            </a>
            <a href="#facebook">
              <i className="fab fa-twitter"></i>Terms & Conditions
            </a>
            <a href="#facebook">
              <i className="fab fa-instagram"></i>Refund Policy
            </a>
            <a href="#Support">
              <i className="fab fa-youtube"></i> Support
            </a>
          </div>
        </Col>
      </Row>
      <hr />
      <Row>
        <Col className="text-center">
          <p>
            We provide quality education to students from 9th to PhD level
            through Online & Offline learning.
          </p>
          <p className="mb-0">
            © {new Date().getFullYear()} VAVA LMS. All rights reserved.
          </p>
        </Col>
      </Row>
    </footer>
  );
};

export default Footer;
