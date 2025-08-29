import { useEffect, useState } from "react";
import React from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        console.log(err);
      }
    };
    getData();
  }, []);

  return (
    <div className="product-catalog">
      <h1>Product Catalog</h1>
      <p>Discover amazing products</p>

      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
            <h2>{product.title}</h2>
            <span className="brand">{product.brand}</span>
            <p>{product.description}</p>
            <div className="price-section">
              <span className="price">${product.price}</span>
              <span className="discount">-{product.discountPercentage}%</span>
            </div>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
