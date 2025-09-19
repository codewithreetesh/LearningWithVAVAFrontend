import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Toast, ToastContainer } from "react-bootstrap";

import Navbar from "../pages/Navbar";
import Profile from "../pages/Profile";
import Attendance from "../pages/Attendance";
import Dashboard1 from "../pages/Dashboard1";
import Registration from "../pages/Registration";
import { AuthContext } from "../../Contexts/AuthContext";
import Classes from "../pages/Classes";
import AddCoursesPage from "../pages/AddCoursePage";

const Dashboard = () => {
  const { user, isLoggedIn , logout} = useContext(AuthContext);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showLogoutToast, setShowLogoutToast] = useState(false); // ✅ Toast state
  const navigate = useNavigate();


  useEffect(() => {
    if (!isLoggedIn || user?.role !== "Admin") {
      alert("Please login as Admin first");
      navigate("/login");
    }
  }, [isLoggedIn, user, navigate]);

  const renderContent = () => {
    switch (activePage) {
      case "profile":
        return <Profile user={user} />;
      case "attendance":
        return <Attendance user={user} />;
      case "dashboard":
        return <Dashboard1 />;
      case "registration":
        return <Registration />;
      case "addcoursepage":
        return <AddCoursesPage />;
        case "classes":
        return <Classes />;
        case "settings":
        return <h3>Settings Page</h3>;
      default:
        return <h3>Select an option from sidebar</h3>;
    }
  };

  // ✅ Handle logout from Navbar
  const handleLogout = () => {
    setShowLogoutToast(true);
  };

  return (
    <div className="layout-wrapper">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={handleLogout} // ✅ pass logout handler
      />

      <div
        className="layout-content"
        style={{
          width: sidebarOpen ? "80%" : "100%",
          marginLeft: sidebarOpen ? "20%" : "0",
          transition: "width 0.3s ease, marginLeft 0.3s ease",
          padding: "2px",
        }}
      >
        {renderContent()}
      </div>

      {/* ✅ Toast Container */}
      <ToastContainer position="top-end" className="p-3">
        <Toast
          bg="success"
          show={showLogoutToast}
          onClose={() => setShowLogoutToast(false)}
          delay={3000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Logout</strong>
          </Toast.Header>
          <Toast.Body className="text-white">Logout successful!</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
};

export default Dashboard;
