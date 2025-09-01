import React from "react";

// Functional Component with destructuring + default props
const ProfileCard = ({ name, age, city }) => {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.text}>Age: {age}</p>
      <p style={styles.text}>City: {city}</p>
    </div>
  );
};

// Default props
ProfileCard.defaultProps = {
  name: "Unknown User",
  age: "N/A",
  city: "Unknown City",
};

// Inline styles
const styles = {
  card: {
    width: "300px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
  },
  name: {
    fontSize: "24px",
    color: "#333",
    marginBottom: "10px",
  },
  text: {
    fontSize: "18px",
    margin: "5px 0",
    color: "#555",
  },
};

export default ProfileCard;
