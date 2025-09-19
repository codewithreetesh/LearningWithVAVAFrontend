import React, { useState, useContext } from "react";
import {
  Row,
  Col,
  Form,
  Button,
  Card,
  Toast,
  ToastContainer,
  InputGroup,
} from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import logo from "../../assets/Images/1.png";
import { AuthContext } from "../../../src/Contexts/AuthContext";
import "../Css/Login.css";
import "../Css/Customtoust.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [toast, setToast] = useState({ show: false, message: "", variant: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "/api/user/login",
        formData
      );

      if (response.data.code === 200 && response.data.message === "Login successful") {
        const user = response.data.data.user;
        const token = response.data.data.token;

        login(user);
        localStorage.setItem("token", token);

        setToast({ show: true, message: "Login successful", variant: "success" });

        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        setToast({
          show: true,
          message: response.data.message || "Login failed",
          variant: "danger",
        });
      }
    } catch (error) {
      setToast({
        show: true,
        message: "Login failed. Check your credentials or try again later.",
        variant: "danger",
      });
    }
  };

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <div className="login-wrapper">
      <Row className="justify-content-center w-100 m-0">
        <Col xs={11} sm={9} md={6} lg={5}>
          <Card className="p-4 shadow login-card">
            <Card.Body>
              <img
                src={logo}
                alt="VAVA LMS Logo"
                className="d-block mx-auto mb-3"
                style={{ width: "70px", height: "70px" }}
              />

              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <InputGroup>
                    <Form.Control
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <InputGroup.Text onClick={togglePassword} style={{ cursor: "pointer" }}>
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </InputGroup.Text>
                  </InputGroup>
                </Form.Group>

                <div className="d-grid mb-3">
                  <Button variant="primary" type="submit">
                    Login
                  </Button>
                  <Button variant="light" href="/" className="mt-3">
                    Back
                  </Button>
                </div>

                <div className="text-center">
                  <a href="#forgot">Forgot password?</a>
                  <br />
                  <a href="/Registration">Don't have an account? Register</a>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <ToastContainer position="top-right" className="custom-toast-container">
        <Toast
          onClose={() => setToast({ ...toast, show: false })}
          show={toast.show}
          bg={toast.variant}
          delay={2000}
          autohide
        >
          <Toast.Body className="text-white">{toast.message}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default Login;
