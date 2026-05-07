import React from 'react';
import { toast } from 'react-toastify';

export default function Security() {
  const user = JSON.parse(localStorage.getItem('user'));

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    toast.info("Password update request sent to email.");
  };

  if (!user) return <div className="container py-5">Please login to access security settings.</div>;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Login & Security</h2>
      
      <div className="row g-4">
        <div className="col-md-8">
          {/* Password Section */}
          <div className="card border-0 shadow-sm rounded-4 p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Password</h5>
              <button className="btn btn-sm btn-outline-dark rounded-pill px-3" onClick={handlePasswordUpdate}>Edit</button>
            </div>
            <p className="text-muted small">Update your password regularly to keep your account secure.</p>
            <input type="password" dvalue="********" className="form-control bg-light border-0" disabled />
          </div>

          {/* 2FA Section */}
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Two-Factor Authentication (2FA)</h5>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" role="switch" id="2faSwitch" />
              </div>
            </div>
            <p className="text-muted small">Add an extra layer of security to your account by requiring a code from your phone.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-warning-subtle border-0 rounded-4 p-4">
            <h6 className="fw-bold"><i className="bi bi-shield-check me-2"></i>Security Score</h6>
            <div className="progress mt-3" style={{ height: '10px' }}>
              <div className="progress-bar bg-warning" style={{ width: '65%' }}></div>
            </div>
            <p className="mt-3 small text-dark">Your account is 65% secure. Enable 2FA to reach 100%.</p>
          </div>
        </div>
      </div>
    </div>
  );
}