import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Laptop", price: "$999", short: "High performance", img: "https://via.placeholder.com/150", desc: "A powerful laptop for students and professionals." },
  { id: 2, name: "Phone", price: "$699", short: "Latest model", img: "https://via.placeholder.com/150", desc: "A sleek phone with advanced camera and features." },
  { id: 3, name: "Headphones", price: "$199", short: "Noise cancelling", img: "https://via.placeholder.com/150", desc: "Comfortable over-ear headphones with clear sound." }
];

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="App">
      <h2>Product List</h2>
      <div className="product-list">
        {products.map(p => (
          <div key={p.id} className="product" onClick={() => setSelected(p)}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.short}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="popup">
          <div className="popup-content">
            <img src={selected.img} alt={selected.name} />
            <h2>{selected.name}</h2>
            <p>{selected.price}</p>
            <p>{selected.desc}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
