import React from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';
import './App.css';
import PaymentButton from './PaymentButton';


const App = () => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/products');
        setProduct(response.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    };

    fetchProduct();
  }, []);

  if (!product) {
    return <div className="app-container"><p>Loading...</p></div>;
  }

  return (
    <div className="app-container">
      <h1>Product</h1>
      <div className="product-card">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
        <h2>{product.title || product.name}</h2>
        <p>{product.description}</p>
        <p className="price">
          Price: {product.price?.currency === 'INR' ? '₹' : product.price?.currency === 'USD' ? '$' : ''}{
            ((product.price?.amount || 0) / 100).toFixed(2)
          }
        </p>
        <PaymentButton />
      </div>
    </div>
  );
}

export default App
