// src/Component/pages/LibraryPage.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Table } from 'react-bootstrap';
import '../Css/Library.css';

const LibraryPage = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [book, setBook] = useState({
    title: '',
    author: '',
    category: '',
    notes: ''
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    if (book.title && book.author) {
      setBooks([...books, book]);
      setBook({ title: '', author: '', category: '', notes: '' });
    }
  };

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="library-container mt-5">
      <h2 className="text-center mb-4">📚 Library Management </h2>

      <Form onSubmit={handleAddBook} className="mb-4 p-3 add-form">
        <Row className="mb-2">
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Book Title"
              name="title"
              value={book.title}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Author"
              name="author"
              value={book.author}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Category"
              name="category"
              value={book.category}
              onChange={handleChange}
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Notes"
              name="notes"
              value={book.notes}
              onChange={handleChange}
            />
          </Col>
        </Row>
        <Button type="submit" variant="success" className="w-100">➕ Add Book</Button>
      </Form>

      <Form.Control
        type="text"
        placeholder="🔍 Search by title..."
        className="mb-3"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <Table bordered hover responsive>
        <thead className="table-header">
          <tr>
            <th>#</th>
            <th>📖 Title</th>
            <th>✍️ Author</th>
            <th>📂 Category</th>
            <th>📝 Notes</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.map((b, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.notes}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default LibraryPage;
