import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Table } from "react-bootstrap";
import axios from "axios";
import "../Css/Classes.css"; // Custom CSS for badges/colors

const ClassesPage = () => {
  const [classesList, setClassesList] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingClass, setEditingClass] = useState(null);
  const [newClassData, setNewClassData] = useState({
    className: "",
    subject: "",
    teacherId: "",
    teacherName: "",
  });

  // Fetch all teachers from backend
const fetchTeachers = () => {
  axios
    .get("http://localhost:7454/api/teacher/all")
    .then((res) => {
      const response = res.data; // backend ka pura response
      if (response.code === 200) {
        setTeachers(Array.isArray(response.data) ? response.data : [response.data]); // data array ya object ho
        setError(""); // koi error nahi
      } else {
        // Agar backend code 200 nahi hai to error show karo
        setError(response.message || "Data not present");
        setTeachers([]);
      }
    })
    .catch((err) => {
      console.error("Teacher fetch error:", err);
      setError(err.response?.data?.message || "Failed to load teachers.");
      setTeachers([]);
    });
};

  // Fetch all classes from backend
 const fetchClasses = () => {
  setLoading(true);
  axios
    .get("http://localhost:7454/api/class/all")
    .then((res) => {
      const response = res.data; // pura backend response

      if (response.code === 200) {
        // data available
        setClassesList(Array.isArray(response.data) ? response.data : [response.data]);
        setError("");
      } else {
        // backend code 200 nahi → error show karo
        setError(response.message );
        setClassesList([]);
      }

      setLoading(false);
    })
    .catch((err) => {
      console.error("Fetch classes error:", err);
      setError(err.response?.data?.message || "Failed to load classes.");
      setClassesList([]);
      setLoading(false);
    });
};

  useEffect(() => {
    fetchTeachers();
    fetchClasses();
  }, []);

  // Handle delete class
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      axios
        .delete(`http://localhost:7454/api/class/${id}`)
        .then(() => fetchClasses())
        .catch(() => alert("Failed to delete class."));
    }
  };

  // Handle edit class
  const handleEdit = (cls) => {
    setEditingClass(cls);
    setNewClassData({
      className: cls.className,
      subject: cls.subject,
      teacherId: cls.teacherId,
      teacherName: cls.teacherName,
    });
  };

  // Save updated class
  const saveUpdate = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:7454/api/class/${editingClass.classId}`, newClassData)
      .then(() => {
        fetchClasses();
        setEditingClass(null);
        setNewClassData({ className: "", subject: "", teacherId: "", teacherName: "" });
      })
      .catch(() => alert("Failed to update class."));
  };

  // Add new class
  const handleAddClass = (e) => {
    e.preventDefault();
    if (!newClassData.className || !newClassData.teacherId) {
      return alert("Class Name and Teacher are required.");
    }
    axios
      .post("http://localhost:7454/api/class", newClassData)
      .then(() => {
        setNewClassData({ className: "", subject: "", teacherId: "", teacherName: "" });
        fetchClasses();
      })
      .catch(() => alert("Failed to add class."));
  };

  return (
    <Container className="mt-5">
      <h3 className="mb-4 text-center">Classes Management</h3>

      {/* Add / Edit Class Form */}
      <Form onSubmit={editingClass ? saveUpdate : handleAddClass}>
        <Row className="mb-3">
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Class Name"
              value={newClassData.className}
              onChange={(e) =>
                setNewClassData({ ...newClassData, className: e.target.value })
              }
              required
            />
          </Col>

          <Col md={2}>
            <Form.Select
              value={newClassData.teacherId || ""}
              onChange={(e) => {
                const selectedId = e.target.value;
                const teacher = teachers.find((t) => t.teacherId === selectedId);
                setNewClassData({
                  ...newClassData,
                  teacherId: selectedId,
                  teacherName: teacher ? `${teacher.firstName} ${teacher.lastName}` : "",
                });
              }}
              required
            >
              <option value="">Select Teacher</option>
              {teachers.map((t) => (
                <option key={t.teacherId} value={t.teacherId}>
                  {t.teacherId}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Teacher Name"
              value={newClassData.teacherName || ""}
              readOnly
            />
          </Col>

          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Subject"
              value={newClassData.subject}
              onChange={(e) => setNewClassData({ ...newClassData, subject: e.target.value })}
            />
          </Col>

          <Col md={1}>
            <Button type="submit" variant={editingClass ? "warning" : "success"} block>
              {editingClass ? "Update" : "Add"}
            </Button>
          </Col>
        </Row>
      </Form>

      {loading && <p className="text-center text-muted">Loading classes...</p>}
      {error && <p className="text-center text-danger">{error}</p>}

      {/* Classes Table */}
      <Table bordered hover responsive className="text-center mt-4">
        <thead className="table-dark">
          <tr>
            <th>Class Name</th>
            <th>Subject</th>
            <th>Teacher ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {classesList.length > 0 ? (
            classesList.map((cls) => (
              <tr key={cls.classId}>
                <td>{cls.className}</td>
                <td>{cls.subject || "N/A"}</td>
                <td>{cls.teacherId || "N/A"}</td>
                <td>
                  <Button
                    size="sm"
                    variant="info"
                    className="me-2"
                    onClick={() => handleEdit(cls)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(cls.classId)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            !loading && (
              <tr>
                <td colSpan="5" className="text-center text-muted">
                  No classes found.
                </td>
              </tr>
            )
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default ClassesPage;
