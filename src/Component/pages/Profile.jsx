import React, { useState } from "react";
import "../Css/profile.css";
import StudentLayout from "./StudentLayout";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Reetesh Kumar",
    studentId: "STU12345",
    email: "reetesh@example.com",
    phone: "+91 9876543210",
    gender: "Male",
    role: "Student",
    address: "123, ABC Street, India",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setIsEditing(false);
    // Yahan API call karke backend me update bhi kar sakte ho
    console.log("Updated profile:", profile);
  };

  return (
    <StudentLayout>
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-photo">
          <img
            src="https://via.placeholder.com/150"
            alt="User Profile"
          />
        </div>

        <div className="profile-info">
          <div className="profile-header">
            <h2>Profile</h2>
            <button
              className="edit-btn"
              onClick={isEditing ? handleSave : handleEditToggle}
            >
              {isEditing ? "Save" : "Edit"}
            </button>
          </div>

          <div className="profile-row">
            <span className="label">Full Name:</span>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
              />
            ) : (
              <span className="value">{profile.name}</span>
            )}
          </div>

          <div className="profile-row">
            <span className="label">Student ID:</span>
            <span className="value">{profile.studentId}</span>
          </div>

          <div className="profile-row">
            <span className="label">Email:</span>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
              />
            ) : (
              <span className="value">{profile.email}</span>
            )}
          </div>

          <div className="profile-row">
            <span className="label">Phone:</span>
            {isEditing ? (
              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
              />
            ) : (
              <span className="value">{profile.phone}</span>
            )}
          </div>

          <div className="profile-row">
            <span className="label">Gender:</span>
            {isEditing ? (
              <select name="gender" value={profile.gender} onChange={handleChange}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <span className="value">{profile.gender}</span>
            )}
          </div>

          <div className="profile-row">
            <span className="label">Role:</span>
            <span className="value">{profile.role}</span>
          </div>

          <div className="profile-row">
            <span className="label">Address:</span>
            {isEditing ? (
              <textarea
                name="address"
                value={profile.address}
                onChange={handleChange}
              />
            ) : (
              <span className="value">{profile.address}</span>
            )}
          </div>
        </div>
      </div>
    </div>
    </StudentLayout>
  );
};

export default Profile;
