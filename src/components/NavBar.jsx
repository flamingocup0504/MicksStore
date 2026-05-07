import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar({ cartCount, onSearch }) {
  const navigate = useNavigate();
  
  // Get user from localStorage
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload(); // Refresh to clear state
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 sticky-top shadow-sm">
      <div className="container">
        {/* LOGO */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          Mick's <span className="text-warning">Store</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* SEARCH BAR */}
          <div className="mx-auto my-2 my-lg-0" style={{ width: '45%' }}>
            <div className="input-group">
              <input 
                type="text" 
                className="form-control border-0 rounded-start-pill ps-4" 
                placeholder="Search tech, food..." 
                onChange={(e) => onSearch(e.target.value)}
              />
              <span className="input-group-text bg-white border-0 rounded-end-pill pe-4">
                <i className="bi bi-search text-muted"></i>
              </span>
            </div>
          </div>

          <ul className="navbar-nav align-items-center">
            <li className="nav-item me-3 border-end border-secondary pe-3 d-none d-lg-block">
              <Link to="/micks-plus" className="nav-link fw-bold text-warning p-0">
                Mick's Plus ✨
              </Link>
            </li>

            {/* AUTH LOGIC */}
            {user ? (
              <li className="nav-item dropdown me-2">
                <button className="btn btn-link nav-link dropdown-toggle text-white fw-semibold" data-bs-toggle="dropdown">
                Hi, {user?.name || 'User'}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                  <li><Link className="dropdown-item" to="/profile"><i className="bi bi-person me-2"></i>Profile</Link></li>
                  <li><Link className="dropdown-item" to="/security"><i className="bi bi-shield-lock me-2"></i>Security</Link></li>
                  <li><Link className="dropdown-item" to="/orders"><i className="bi bi-box-seam me-2"></i>Orders</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</button></li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white small fw-bold px-2" to="/login">Login</Link>
                </li>
                <li className="nav-item me-2">
                  <Link className="btn btn-warning btn-sm rounded-pill px-3 fw-bold" to="/signup">Sign Up</Link>
                </li>
              </>
            )}
            
            {/* CART ICON */}
            <li className="nav-item">
              <Link className="nav-link text-white position-relative px-3" to="/cart">
                <i className="bi bi-cart3 fs-4"></i>
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark border border-dark">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}