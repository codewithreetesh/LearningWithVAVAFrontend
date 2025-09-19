import React from "react";
import { Navbar, Nav, Image } from "react-bootstrap";
import "../Css/StudentLayout.css";
import logo from '../../assets/Images/1.png';  

const StudentLayout = ({ children }) => {
  return (
    <div className="student-layout">
      {/* Navbar */}
      <Navbar expand="lg" className="student-nav px-4">
        <Navbar.Brand href="/" className="dashboard-logo">
          <img
              src={logo}
              alt="VAVA LMS Logo"
              style={{ width: '60px', height: '60px', marginRight: '10px' }}
            />
            VAVA
        </Navbar.Brand>

        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto nav-links">
            <Nav.Link href="/StudentDashboard">Dashboard</Nav.Link>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#attendance">Attendance</Nav.Link>
            <Nav.Link href="#progress">Progress</Nav.Link>
          </Nav>
          <div className="profile-section ms-4">
            <Image
              src="https://i.pravatar.cc/40"
              roundedCircle
              className="profile-img"
            />
          </div>
        </Navbar.Collapse>
      </Navbar>

      {/* Children Content */}
      <div className="student-content">{children}</div>

      {/* Footer */}
      <footer className="student-footer text-center mt-5">
        <p>© 2025 EduSphere. All Rights Reserved.</p>
        <p>
          Designed with ❤️ by <strong>Reetesh Kumar</strong>
        </p>
      </footer>
    </div>
  );
};

export default StudentLayout;
