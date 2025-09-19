import React, { useEffect, useState } from "react";
import img1 from "../../../src/assets/Images/6.jpg";
import img2 from "../../../src/assets/Images/7.jpg";
import img3 from "../../../src/assets/Images/8.jpg";
import img4 from "../../../src/assets/Images/9.jpg";
import img5 from "../../../src/assets/Images/10.jpg";

const images = [img1, img2,img3,img4,img5];

const AutoSlider = () => {
  const [index, setIndex] = useState(0);

  // Auto slide logic
  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [index]);

  // Go to next image
  const goToNext = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  // Go to previous image
  const goToPrev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div style={styles.sliderContainer}>
      <div style={styles.slider}>
        <img
          src={images[index]}
          alt={`Slide ${index + 1}`}
          style={styles.image}
        />
        <button style={{ ...styles.button, left: "10px" }} onClick={goToPrev}>
          &#8592;
        </button>
        <button style={{ ...styles.button, right: "10px" }} onClick={goToNext}>
          &#8594;
        </button>
      </div>
    </div>
  );
};

const styles = {
  sliderContainer: {
    textAlign: "center",
    padding: "50px",
  },
  slider: {
    
    position: "relative",
    width: "100%", // Make it full width
    maxWidth: "800px", // Looks better on PC
    height: "auto", // Let height be dynamic
    aspectRatio: "16/9", // Maintain perfect aspect ratio
    margin: "0 auto",
    overflow: "hidden",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0, 0, 0, 0.3)",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover", // Fill without stretch
    objectPosition: "center",
    transition: "opacity 0.5s ease-in-out",
    display: "block",
  },
  button: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(0, 0, 0, 0.5)",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    fontSize: "18px",
    cursor: "pointer",
    zIndex: 10,
    borderRadius: "5px",
    userSelect: "none",
  },
};

export default AutoSlider;
