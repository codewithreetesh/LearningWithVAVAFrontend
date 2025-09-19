// src/components/Header.js
import React from 'react';
import { Navbar, Nav, Container, Form, Button, NavDropdown, Badge } from 'react-bootstrap';
import './Header.css';
import logo from '../../assets/Images/1.png';  
import cartIcon from '../../assets/Images/12.jpg';

const Header = ({ cartItems = [] }) => {
  return (
    <header>
      <Navbar expand="lg" className="custom-navbar" fixed="top">
        <Container fluid>
          <Navbar.Brand href="/">
            <img
              src={logo}
              alt="VAVA LMS Logo"
              style={{ width: '60px', height: '60px', marginRight: '10px' }}
            />
            VAVA
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto my-2 my-lg-0" style={{ maxHeight: '100px' }} navbarScroll>
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/courses">Courses</Nav.Link>
              <NavDropdown title="More" id="navbarScrollingDropdown">
                <NavDropdown.Item href="#about">About Us</NavDropdown.Item>
                <NavDropdown.Item href="#contact">Contact</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#faq">FAQ</NavDropdown.Item>
              </NavDropdown>
            </Nav>

            <Form className="d-flex itemsearch">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
                style={{ width: '300px' }}
              />
              <Button variant="outline-success">Search</Button>
            </Form>

            <Nav.Link href="/Login" className="ms-3">Login</Nav.Link>

            {/* Cart Icon */}
            <Nav.Link href="/cart" className="ms-3 position-relative">
              <img
                src={cartIcon}
                alt="Cart"
                style={{ width: '30px', height: '30px' }}
              />
              {cartItems.length > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartItems.length}
                </Badge>
              )}
            </Nav.Link>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
