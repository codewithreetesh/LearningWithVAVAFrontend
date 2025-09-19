import React, { useState, useEffect } from "react";
import CourseCard from "../../Component/pages/CoursesCard";
import Layout from "../Common/Layout";
import "../Css/Courses.css";

const Courses = () => {
  const [courseList, setCourseList] = useState([]);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  useEffect(() => {
    const storedCourses = JSON.parse(localStorage.getItem("courses")) || [];
    setCourseList(storedCourses);
  }, []);

  const addToCart = (course) => {
    if (!cart.some((c) => c.id === course.id)) {
      const updatedCart = [...cart, course];
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };

  return (
    <Layout cart={cart}>
      <div className="courses-container">
        <h2 className="courses-title">📚 All Available Courses</h2>

        {courseList.length === 0 ? (
          <p className="no-course">No courses available. Please add some!</p>
        ) : (
          <div className="courses-grid">
            {courseList.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onAddToCart={addToCart}
                isInCart={cart.some((c) => c.id === course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Courses;
