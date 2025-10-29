import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import CareerDetails from "./pages/CareerDetails";
import CareerSelection from "./pages/CareerSelection";
import Home from "./pages/home";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<CareerSelection />} />
        <Route path="/career/:goal" element={<CareerDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
