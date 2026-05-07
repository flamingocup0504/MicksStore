import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Profile() {
  const [user, setUser] = useState(null);
  const API_URL = 'http://localhost:5000/user';

  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => setUser(data))
      .catch(() => toast.error("Profile not found on port 5000"));
  }, []);

  if (!user) return <div className="container py-5 text-center"><h4>Loading Profile from 5000...</h4></div>;

  const accountFeatures = [
    { title: "Your Orders", desc: "Track or buy things again", icon: "📦", path: "/orders" },
    { title: "Your Payments", desc: "Manage payment methods", icon: "💳", path: "/payments" },
    { title: "Mick Plus", desc: "View benefits", icon: "⭐", path: "/micks-plus" },
    { title: "Login & Security", desc: "Edit login and name", icon: "🔐", path: "/login" },
  ];

  return (
    <div className="container py-5">
      <h2 className="fw-normal mb-4">Your Account</h2>
      <div className="row g-4">
        {accountFeatures.map((feature, index) => (
          <div key={index} className="col-md-4">
            <Link to={feature.path} className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm border-secondary-subtle" style={{ cursor: 'pointer' }}>
                <div className="card-body d-flex align-items-center">
                  <div className="fs-1 me-3">{feature.icon}</div>
                  <div>
                    <h5 className="card-title mb-1 fw-bold">{feature.title}</h5>
                    <p className="card-text text-muted small mb-0">{feature.desc}</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <hr className="my-5" />
      <div className="card p-4 border-0 shadow-sm">
        <h4>User: {user.name}</h4>
        <p className="mb-0 text-muted">{user.email}</p>
      </div>
    </div>
  );
}