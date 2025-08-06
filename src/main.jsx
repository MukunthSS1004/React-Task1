import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import App from "./App";
import CardList from "./CardList";
import "./index.css";

function SlidingNav() {
  const location = useLocation();
  return (
    <div className="sliding-nav-bg">
      <div className="sliding-nav">
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Name List
        </Link>
        <Link
          to="/cards"
          className={location.pathname === "/cards" ? "active" : ""}
        >
          People Cards
        </Link>
        <div
          className="slider"
          style={{
            left: location.pathname === "/cards" ? "50%" : "0%",
          }}
        />
      </div>
    </div>
  );
}

// ...existing code...
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SlidingNav />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/cards" element={<CardList />} />
        </Routes>
      </div>
    </BrowserRouter>
  </React.StrictMode>
);
// ...existing code...