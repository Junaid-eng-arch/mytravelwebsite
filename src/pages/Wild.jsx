import React from "react";
import wildImg from "../assets/wild.jpg"; // update path if needed

const Wild = () => {
  return (
    <section style={styles.section}>
      {/* Left Image */}
      <div style={styles.imageContainer}>
        <img src={wildImg} alt="Wild Life" style={styles.image} />
      </div>

      {/* Right Content */}
      <div style={styles.content}>
        <h2 style={styles.title}>Giving Back</h2>
        <h4 style={styles.subtitle}>
          RESPONSIBLE TRAVEL AT OUR HEARTS
        </h4>
        <p style={styles.text}>
          At Wild Frontiers we do more than pay lip services to Responsible
          Tourism. Find out more about the Wild Frontiers Foundation and how we
          design our adventures with the local people, culture and eco-system
          in mind.
        </p>
      </div>
    </section>
  );
};

const styles = {
  section: {
    display: "flex",
    width: "100%",
    minHeight: "420px",
    backgroundColor: "#1e1e1e",
  },
  imageContainer: {
    flex: 1.2,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  content: {
    flex: 1,
    padding: "60px 50px",
    color: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
    fontFamily: "Georgia, serif",
  },
  subtitle: {
    fontSize: "18px",
    letterSpacing: "1px",
    color: "#d9a441",
    marginBottom: "20px",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.7",
    color: "#e0e0e0",
  },
};

export default Wild;
