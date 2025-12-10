import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState([]);

  // 1. LOGIN FUNCTION (Hits Node.js Auth Service)
  const login = async () => {
    try {
      const res = await axios.post('http://localhost:4000/login', {
        username,
        password
      });
      setToken(res.data.token);
      alert('Login Successful!');
      fetchProducts(); // Auto-load products after login
    } catch (err) {
      alert('Login Failed. Did you register the user?');
    }
  };

  // 2. FETCH PRODUCTS FUNCTION (Hits Python Product Service)
  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🛍️ E-Commerce Microservices Cluster</h1>
        
        {!token ? (
          <div className="card">
            <h2>Login</h2>
            <input 
              placeholder="Username" 
              onChange={e => setUsername(e.target.value)} 
            />
            <input 
              type="password" 
              placeholder="Password" 
              onChange={e => setPassword(e.target.value)} 
            />
            <button onClick={login}>Login</button>
            <p className="small">Tip: Use the user 'testuser' you created earlier!</p>
          </div>
        ) : (
          <div className="card">
            <h2>📦 Product Catalog</h2>
            <p>Welcome, {username}!</p>
            <div className="grid">
              {products.map(p => (
                <div key={p._id} className="product-card">
                  <h3>{p.name}</h3>
                  <p className="price">${p.price}</p>
                  <p>{p.category}</p>
                </div>
              ))}
            </div>
            <button onClick={fetchProducts}>Refresh Catalog</button>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;