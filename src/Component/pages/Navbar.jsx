import React, { useState } from "react";
import {
  FaHome,
  FaEllipsisV,
  FaSearch,
  FaEnvelope,
  FaBell,
} from "react-icons/fa";

import Dropdown from "react-bootstrap/Dropdown";
import { useNavigate } from "react-router-dom";  // <-- import useNavigate
import "../Css/SidebarNavbar.css";

const Navbar = ({ activePage, setActivePage, sidebarOpen, setSidebarOpen ,onLogout }) => {
  const [zoom, setZoom] = useState(100);
  const navigate = useNavigate(); // initialize navigate

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleZoomChange = (e) => {
    const val = Number(e.target.value);
    setZoom(val);
    document.body.style.zoom = val + "%";
  };

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  // Logout handler
const handleLogout = async () => {
    const token = localStorage.getItem("token");
    try {
      await fetch("http://localhost:8080/api/user/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Logout API call failed:", error);
    }

    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <nav
        className="sidebar-navbar"
        style={{
          width: sidebarOpen ? "80%" : "100%",
          marginLeft: sidebarOpen ? "20%" : "0",
          transition: "width 0.3s ease, margin-left 0.3s ease",
        }}
      >
        {/* Sidebar toggle icon */}
        <div
          className="sidebar-navbar-toggle"
          onClick={toggleSidebar}
          title={sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          <FaEllipsisV />
        </div>

        {/* Search input */}
        <div className="sidebar-navbar-search">
          <input
            type="text"
            placeholder="Search..."
            className="sidebar-navbar-search-input"
          />
          <FaSearch className="sidebar-navbar-search-icon" />
        </div>

        {/* Zoom dropdown */}
        <select
          value={zoom}
          onChange={handleZoomChange}
          className="sidebar-navbar-zoom-select"
          title="Page Zoom"
        >
          <option value={50}>50%</option>
          <option value={75}>75%</option>
          <option value={100}>100%</option>
          <option value={125}>125%</option>
          <option value={150}>150%</option>
          <option value={200}>200%</option>
        </select>

        {/* Messages and notifications icons */}
        <div className="sidebar-navbar-icons">
          <div className="sidebar-navbar-icon" title="Messages">
            <FaEnvelope />
          </div>
          <div className="sidebar-navbar-icon" title="Notifications">
            <FaBell />
          </div>
        </div>

        {/* Ellipsis icon with dropdown for Logout */}
        <Dropdown>
          <Dropdown.Toggle variant="success" id="dropdown-basic">
            /
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </nav>

      {/* Sidebar menu */}
      <div className={`sidebar-menu ${sidebarOpen ? "open" : ""}`}>
        <h3 className="sidebar-menu-title">Admin</h3>
        <ul className="sidebar-menu-list">
          {[
            "dashboard",
            "attendance",
            "addcoursepage",
            "settings",
            "registration",
            "classes",
          ].map((page) => (
            <li
              key={page}
              className={`sidebar-menu-item ${
                activePage === page ? "active" : ""
              }`}
              onClick={() => handlePageChange(page)}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </li>
          ))}
        </ul>
      </div>

      {/* Spacer for fixed nav height */}
      <div className="sidebar-navbar-spacer"></div>
    </>
  );
};

export default Navbar;
