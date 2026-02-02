import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Map from "./mapPage";
import FileUpload from "./landing"

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FileUpload />} />
        <Route path="/map" element={<Map />} />
      </Routes>
    </Router>
  );
};

export default App;
