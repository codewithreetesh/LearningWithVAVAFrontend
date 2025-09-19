import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Table, Modal } from 'react-bootstrap';
import axios from 'axios';
import '../Css/Attendance.css';

const AttendancePage = () => {
  const [users, setUsers] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [form, setForm] = useState({ id: '', name: '', role: '', status: 'Present' });
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);

  // Popup state
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  // Search state
  const [searchType, setSearchType] = useState('id'); // 'id' | 'name' | 'date'
  const [searchValue, setSearchValue] = useState('');

  // Fetch users
  useEffect(() => {
    axios.get('http://localhost:7454/api/user/all')
      .then(res => setUsers(res.data.data || []))
      .catch(err => console.error('Failed to fetch users', err));
  }, []);

  // Fetch attendance records
  const fetchAttendance = () => {
    axios.get('http://localhost:7454/api/attendance/all')
      .then(res => {
        const data = res.data.data || [];
        setAttendanceData(data);
        setFilteredData(data); // initially all data
      })
      .catch(err => console.error('Failed to fetch attendance', err));
  };

  useEffect(() => {
    fetchAttendance();
    const interval = setInterval(fetchAttendance, 20000); // 20 sec refresh
    return () => clearInterval(interval);
  }, []);

  const getUserId = (user) => user.admin?.adminId || user.teacher?.teacherId || user.student?.studentId || user.id;
  const getUserName = (user) => user.admin ? `${user.admin.firstName} ${user.admin.lastName}`
    : user.teacher ? `${user.teacher.firstName} ${user.teacher.lastName}`
    : user.student ? `${user.student.firstName} ${user.student.lastName}` : 'Unknown';

  const handleIdChange = (e) => {
    const selectedId = e.target.value;
    const selectedUser = users.find(u => getUserId(u).toString() === selectedId.toString());
    setForm({
      ...form,
      id: selectedId,
      name: selectedUser ? getUserName(selectedUser) : '',
      role: selectedUser ? selectedUser.role : ''
    });
  };

  const handleStatusChange = (e) => setForm({ ...form, status: e.target.value });
  const handleDateChange = (e) => setDate(e.target.value);

  // Add / Update attendance
  const handleSave = () => {
    if (!form.id || !date) return alert("Select User and Date!");
    const existing = attendanceData.find(a => a.userId.toString() === form.id && a.date === date);

    setLoading(true);
    if (existing) {
      // Update
      axios.put(`http://localhost:7454/api/attendance/${form.id}`, {
        ...existing,
        userId: form.id,
        name: form.name,
        role: form.role,
        date,
        status: form.status === 'Present' ? 'P' : 'A'
      })
        .then(() => { alert("Attendance updated!"); fetchAttendance(); })
        .catch(() => alert("Update failed!"))
        .finally(() => setLoading(false));
    } else {
      // Add
      axios.post('http://localhost:7454/api/attendance/', {
        userId: form.id,
        name: form.name,
        role: form.role,
        date,
        status: form.status === 'Present' ? 'P' : 'A'
      })
        .then(() => { alert("Attendance added!"); fetchAttendance(); })
        .catch(err => {
          if (err.response && err.response.data?.code === 409) {
            setPopupMessage(`Attendance already present for ${form.name} on ${date}`);
            setShowPopup(true);
          } else {
            alert("Add failed!");
          }
        })
        .finally(() => setLoading(false));
    }
  };

  const uniqueDates = [...new Set(attendanceData.map(a => a.date))];

  const getSummary = (id) => {
    const records = attendanceData.filter(a => a.userId.toString() === id.toString());
    let p = 0, a = 0;
    records.forEach(r => r.status === 'P' ? p++ : r.status === 'A' ? a++ : null);
    return { p, a };
  };

  const getStatusForDate = (userId, d) => {
    const record = attendanceData.find(a => a.userId.toString() === userId.toString() && a.date === d);
    return record ? record.status : '';
  };

  // Search function
  const handleSearch = () => {
    let filtered = attendanceData;
    if (!searchValue) {
      setFilteredData(attendanceData);
      return;
    }

    if (searchType === 'id') {
      filtered = attendanceData.filter(a => a.userId.toString().includes(searchValue));
    } else if (searchType === 'name') {
      filtered = attendanceData.filter(a => a.name.toLowerCase().includes(searchValue.toLowerCase()));
    } else if (searchType === 'date') {
      filtered = attendanceData.filter(a => a.date.includes(searchValue));
    }
    setFilteredData(filtered);
  };

  return (
    <Container className="mt-5">
      <h3 className="mb-4 text-center">Attendance Register</h3>

      {/* Search Bar */}
      <Row className="mb-3">
        <Col md={3}>
          <Form.Select value={searchType} onChange={e => setSearchType(e.target.value)}>
            <option value="id">User ID</option>
            <option value="name">Name</option>
            {/* <option value="date">Date</option> */}
          </Form.Select>
        </Col>
        <Col md={6}>
          <Form.Control type="text" value={searchValue} onChange={e => setSearchValue(e.target.value)} placeholder={`Search by ${searchType}`} />
        </Col>
        <Col md={3}>
          <Button type="button" onClick={handleSearch}>Search</Button>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={3}>
          <Form.Select value={form.id} onChange={handleIdChange}>
            <option value="">Select User ID</option>
            {users.map(u => <option key={getUserId(u)} value={getUserId(u)}>{getUserId(u)}</option>)}
          </Form.Select>
        </Col>

        <Col md={4}>
          <Form.Control type="text" value={form.name} placeholder="User Name" readOnly />
        </Col>

        <Col md={2}>
          <Form.Select value={form.status} onChange={handleStatusChange}>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </Form.Select>
        </Col>

        <Col md={3}>
          <Form.Control type="date" value={date} onChange={handleDateChange} />
        </Col>
      </Row>

      <Button type="button" onClick={handleSave} disabled={loading}>
        {loading ? "Saving..." : "Add / Update"}
      </Button>

      <Table bordered responsive className="attendance-table text-center mt-4">
        <thead className="table-dark">
          <tr>
            <th>User Name</th>
            {uniqueDates.map((d, i) => <th key={i}>{d}</th>)}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => {
            const id = getUserId(user);
            const summary = getSummary(id);

            // Check if user has any attendance in filteredData
            const hasRecord = filteredData.some(a => a.userId.toString() === id.toString());
            if (!hasRecord) return null;

            return (
              <tr key={id}>
                <td>{getUserName(user)}</td>
                {uniqueDates.map(d => {
                  const status = getStatusForDate(id, d);
                  return (
                    <td key={d}>
                      {status === 'P' && <span className="present">P</span>}
                      {status === 'A' && <span className="absent">A</span>}
                    </td>
                  );
                })}
                <td><span className="present">P:{summary.p}</span> / <span className="absent">A:{summary.a}</span></td>
              </tr>
            );
          })}
        </tbody>
      </Table>

<Modal 
    show={showPopup} 
    onHide={() => setShowPopup(false)} 
    centered 
    className="custom-modal"
>
    <Modal.Header closeButton>
        <Modal.Title>Duplicate Attendance</Modal.Title>
    </Modal.Header>
    <Modal.Body>{popupMessage}</Modal.Body>
    <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowPopup(false)}>OK</Button>
    </Modal.Footer>
</Modal>
    </Container>
  );
};

export default AttendancePage;
