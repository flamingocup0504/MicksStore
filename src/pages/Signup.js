import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', isPlus: false });
  const navigate = useNavigate();

  const handleSignup = (e) => {
  e.preventDefault();
  
  // 1. Check if email exists
  fetch(`http://localhost:5000/users?email=${formData.email}`)
    .then(res => res.json())
    .then(existing => {
      if (existing.length > 0) {
        toast.error("Email already registered!");
      } else {
        // 2. Create the account
        fetch('http://localhost:5000/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(newUser => {
          // 3. AUTOMATIC LOGIN
          // We save the response (newUser) directly to localStorage
          localStorage.setItem('user', JSON.stringify(newUser));
          
          toast.success(`Welcome to Mick's Store, ${newUser.name}!`);
          
          // 4. Redirect to home and refresh to update the NavBar
          navigate('/');
          window.location.reload(); 
        })
        .catch(() => toast.error("Signup failed. Server down?"));
      }
    });
};
  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="fw-bold text-center mb-4">Create Account</h2>
        <form onSubmit={handleSignup}>
          <div className="mb-3">
            <label className="form-label small fw-bold">Full Name</label>
            <input type="text" className="form-control rounded-pill" required 
              onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">Email</label>
            <input type="email" className="form-control rounded-pill" required 
              onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className="mb-4">
            <label className="form-label small fw-bold">Password</label>
            <input type="password" className="form-control rounded-pill" required 
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="btn btn-warning w-100 fw-bold rounded-pill py-2 mb-3">Sign Up</button>
          <p className="text-center small">Already have an account? <Link to="/login" className="text-warning fw-bold">Login</Link></p>
        </form>
      </div>
    </div>
  );
}