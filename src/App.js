// src/App.js
import React from "react";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      {/* Passing props to Navbar */}
      <Navbar title="Text Utility" />
      <Routes>
        <Route
          path="/"
          element={<TextForm heading="Enter your text below:" />}
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
