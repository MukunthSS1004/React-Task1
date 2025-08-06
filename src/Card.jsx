import React from "react";
import "./Card.css"; // We'll create this for styling

const Card = ({ name, age }) => {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};

export default Card;