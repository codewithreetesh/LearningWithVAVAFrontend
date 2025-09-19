// src/Components/CourseCard.js
import React from "react";
import "../Css/CourseCard.css";

const CourseCard = ({ course, onAddToCart, isInCart }) => {
  const handleCardClick = () => {
    window.open(`/course/${course.id}`, "_blank");
  };

  const discountedPrice = course.discount
    ? Math.round(course.price - (course.price * course.discount) / 100)
    : course.price;

  return (
    <div className="course-card-advanced">
      <div className="course-image-container" onClick={handleCardClick}>
        <img
          src={course.image || "https://via.placeholder.com/400x200"}
          alt={course.title}
          className="course-image"
        />
      </div>

      <h3 className="course-title">{course.title}</h3>

      <p className="course-desc">
        {course.description?.slice(0, 80) || "No description"}...
      </p>

      <div className="price-section">
        {course.isPaid ? (
          course.discount ? (
            <>
              <span className="price-original">₹{course.price}</span>
              <span className="price-discounted">₹{discountedPrice}</span>
              <small className="price-off">({course.discount}% OFF)</small>
            </>
          ) : (
            <span className="price-normal">₹{course.price}</span>
          )
        ) : (
          <span className="badge-free">Free</span>
        )}
      </div>

      <div className="course-actions">
        <button
          className="btn-add-cart"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(course);
          }}
          disabled={isInCart}
        >
          {isInCart ? "✅ Added" : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
