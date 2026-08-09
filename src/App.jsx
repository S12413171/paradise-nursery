import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductList from "./ProductList";
import AboutUs from "./AboutUs";
import CartItem from "./CartItem";
import "./App.css";

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-overlay"></div>

      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <p>
          Bring nature home with beautiful and healthy houseplants.
        </p>

        <a href="/plants" className="get-started-btn">
          Get Started
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/plants" element={<ProductList />} />

      <Route path="/cart" element={<CartItem />} />

      <Route path="/about" element={<AboutUs />} />
    </Routes>
  );
}

export default App;