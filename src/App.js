import React, { useState } from "react";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products] = useState([
    { id: 1, name: "iPhone 14", price: "₹70,000", image: "https://via.placeholder.com/150", description: "Apple smartphone" },
    { id: 2, name: "Samsung S23", price: "₹65,000", image: "https://via.placeholder.com/150", description: "Android flagship" },
    { id: 3, name: "OnePlus 11", price: "₹55,000", image: "https://via.placeholder.com/150", description: "Fast performance" },
    { id: 4, name: "Headphones", price: "₹10,000", image: "https://via.placeholder.com/150", description: "Noise cancelling" },
    { id: 5, name: "Smart Watch", price: "₹5,000", image: "https://via.placeholder.com/150", description: "Fitness tracking" }
  ]);

  return (
    <div className="App">
      <h1>🛒 E-Commerce Store</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;