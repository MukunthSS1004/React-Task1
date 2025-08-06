import React from "react";
import people from "./Data";
import Card from "./Card";
import "./CardList.css"; // For page background

const CardList = () => {
  return (
    <div className="card-list-bg">
      <h1>People List</h1>
      <div className="card-list">
        {people.map((person, idx) => (
          <Card key={idx} name={person.name} age={person.age} />
        ))}
      </div>
    </div>
  );
};

export default CardList;