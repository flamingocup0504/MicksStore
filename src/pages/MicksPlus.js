import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export default function MicksPlus() {
  const [isMember, setIsMember] = useState(false);
  const API_URL = 'http://localhost:5000/user';

  // Check current status on load
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setIsMember(data.isPlus))
      .catch(() => console.log("User data not found"));
  }, []);

  const handleSubscribe = () => {
    fetch(API_URL, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPlus: true })
    })
    .then(res => res.json())
    .then(() => {
      setIsMember(true);
      toast.success("Welcome to Mick's Plus! Benefits active.");
    })
    .catch(() => toast.error("Subscription failed. Try again."));
  };

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="bg-dark text-white rounded-5 p-5 mb-5 shadow-lg text-center position-relative overflow-hidden">
        <div className="position-relative" style={{ zIndex: 2 }}>
          <span className="badge bg-warning text-dark mb-3 px-3 py-2 fw-bold">
            {isMember ? 'MEMBER ACTIVE' : 'PREMIUM MEMBERSHIP'}
          </span>
          <h1 className="display-3 fw-bold mb-3">Mick's <span className="text-warning">Plus</span></h1>
          <p className="fs-5 text-white-50 mb-4 mx-auto" style={{ maxWidth: '600px' }}>
            {isMember 
              ? "You're already enjoying the best of Mick's Store. Your 15% discount is applied at checkout!" 
              : "Elevate your shopping experience with exclusive benefits and members-only pricing."}
          </p>
          
          {!isMember ? (
            <button onClick={handleSubscribe} className="btn btn-warning btn-lg px-5 py-3 fw-bold rounded-pill shadow">
              Join Now for $9.99/mo
            </button>
          ) : (
            <button className="btn btn-outline-warning btn-lg px-5 py-3 fw-bold rounded-pill" disabled>
              Successfully Subscribed
            </button>
          )}
        </div>
        
        {/* Background Decorative Glow */}
        <div className="position-absolute" style={{ 
          top: '-50px', 
          right: '-50px', 
          width: '400px', 
          height: '400px', 
          background: 'radial-gradient(circle, rgba(255,193,7,0.15) 0%, rgba(0,0,0,0) 70%)', 
          borderRadius: '50%' 
        }}></div>
      </div>

      {/* Benefits Grid */}
      <div className="row g-4 text-center">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white">
            <div className="text-warning mb-3">
              <i className="bi bi-lightning-charge-fill display-4"></i>
            </div>
            <h4 className="fw-bold">Instant Delivery</h4>
            <p className="text-muted small">Skip the queue. Plus members get priority fulfillment on every order.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white border-top border-warning border-4">
            <div className="text-warning mb-3">
              <i className="bi bi-percent display-4"></i>
            </div>
            <h4 className="fw-bold">Flat 15% Off</h4>
            <p className="text-muted small">Automatic discount on all items, including Tech and Food categories.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4 rounded-4 bg-white">
            <div className="text-warning mb-3">
              <i className="bi bi-star-fill display-4"></i>
            </div>
            <h4 className="fw-bold">Early Access</h4>
            <p className="text-muted small">Be the first to shop new drops before they hit the general public.</p>
          </div>
        </div>
      </div>
    </div>
  );
}