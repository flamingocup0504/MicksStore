import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/users?email=${email}&password=${password}`)
      .then(res => res.json())
      .then(users => {
        if (users.length > 0) {
          localStorage.setItem('user', JSON.stringify(users[0]));
          toast.success(`Welcome back, ${users[0].name}!`);
          window.location.href = "/"; // Force refresh to update NavBar
        } else {
          toast.error("Invalid email or password");
        }
      });
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="fw-bold text-center mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label small fw-bold">Email Address</label>
            <input 
              type="email" 
              className="form-control rounded-pill" 
              placeholder="mick@plus.com"
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">Password</label>
            <input 
              type="password" 
              className="form-control rounded-pill" 
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-warning w-100 fw-bold rounded-pill py-2">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}