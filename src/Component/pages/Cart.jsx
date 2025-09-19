import React, { useState, useEffect } from 'react';
import Layout from '../Common/Layout';
import { Modal, Button } from 'react-bootstrap';
import "../Css/Cart.css";

const Cart = () => {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [selectedCourse, setSelectedCourse] = useState(null); // Modal
  const [showModal, setShowModal] = useState(false);

  // Remove from cart
  const handleRemove = (courseId) => {
    const updatedCart = cart.filter(c => c.id !== courseId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Modal open
  const handleCardClick = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCourse(null);
  };

  // Total price calculation
  const totalPrice = cart.reduce((total, course) => {
    if (course.isPaid) {
      const discountedPrice = course.discount
        ? Math.round(course.price - (course.price * course.discount) / 100)
        : course.price;
      return total + discountedPrice;
    }
    return total;
  }, 0);

  const handleConfirmPayment = () => {
    // Payment page / placeholder
    alert(`Proceed to payment. Total: ₹${totalPrice}`);
    // You can redirect to payment page here
  };

  return (
    <Layout cart={cart}>
      <div className="container my-5">
        <h2 className="mb-4">🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-muted">Your cart is empty.</p>
        ) : (
          <>
            <div className="row">
              {cart.map((course) => {
                const discountedPrice = course.discount
                  ? Math.round(course.price - (course.price * course.discount) / 100)
                  : course.price;

                return (
                  <div key={course.id} className="col-md-4 mb-4">
                    <div
                      className="card h-100 shadow-sm cart-card"
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleCardClick(course)}
                    >
                      <img
                        src={course.image || "https://via.placeholder.com/250x150"}
                        alt={course.title}
                        className="card-img-top"
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{course.title}</h5>
                        <div className="mt-3">
                          {course.isPaid ? (
                            course.discount ? (
                              <>
                                <span className="text-decoration-line-through text-muted me-2">
                                  ₹{course.price}
                                </span>
                                <span className="text-success fw-bold">
                                  ₹{discountedPrice}
                                </span>{" "}
                                <small className="text-danger">({course.discount}% OFF)</small>
                              </>
                            ) : (
                              <span className="fw-bold text-primary">₹{course.price}</span>
                            )
                          ) : (
                            <span className="badge bg-success px-3 py-2">Free</span>
                          )}
                        </div>
                      </div>
                      <div className="card-footer d-flex justify-content-center">
                        <button
                          className="btn btn-sm btn-outline-danger w-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemove(course.id);
                          }}
                        >
                          ❌ Remove from Cart
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Price & Confirm */}
            <div className="mt-4 text-end">
              <h4>Total: ₹{totalPrice}</h4>
              <Button variant="success" onClick={handleConfirmPayment}>
                💳 Confirm & Pay
              </Button>
            </div>
          </>
        )}

        {/* Modal for Full Description */}
        <Modal show={showModal} onHide={handleCloseModal}>
          <Modal.Header closeButton>
            <Modal.Title>{selectedCourse?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <img
              src={selectedCourse?.image || "https://via.placeholder.com/400x200"}
              alt={selectedCourse?.title}
              className="img-fluid mb-3"
            />
            <p>{selectedCourse?.description || "No description available"}</p>
            {selectedCourse?.isPaid && (
              <p>
                Price: ₹
                {selectedCourse.discount
                  ? Math.round(selectedCourse.price - (selectedCourse.price * selectedCourse.discount) / 100)
                  : selectedCourse.price}
              </p>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </Layout>
  );
};

export default Cart;
