import { useState } from "react";
import "./App.css";

// Arrow function version of App component
const App = () => {
  // State to store the list of items
  const [items, setItems] = useState([]);

  // State to track the input text
  const [input, setInput] = useState("");

  // State to check if we are editing (stores index)
  const [editIndex, setEditIndex] = useState(null);

  // Handle add/update item
  const handleAdd = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      // We are editing an existing item
      const updatedItems = [...items];
      updatedItems[editIndex] = input;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      // We are adding a new item
      setItems([...items, input]);
    }

    setInput(""); // Clear input
  };

  // Handle editing an item
  const handleEdit = (index) => {
    setInput(items[index]); // Show in input
    setEditIndex(index);    // Save index to edit later
  };

  // Handle deleting an item
  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);

    // If deleting the item being edited, reset edit state
    if (editIndex === index) {
      setEditIndex(null);
      setInput("");
    }
  };

  return (
    <div className="container">
      <h1>Name List</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter item..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAdd}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span>{index + 1}. {item}</span>
            <span style={{ marginLeft: "16px" }}>
              <button onClick={() => handleEdit(index)} style={{ marginRight: "4px" }}>Edit</button>
              <button onClick={() => handleDelete(index)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;


