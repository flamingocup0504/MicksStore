import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function ShoppingCart({ items, onUpdate, onRemove }) {
  const navigate = useNavigate();

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.warning("Your cart is empty!");
      return;
    }

    navigate('/checkout', { 
      state: { 
        cartItems: items, 
        total: subtotal.toFixed(2) 
      } 
    });
  };

  return (
    <div className="container py-5">
      {/* 1. BACK TO HOME LINK */}
      <div className="mb-4">
        <Link to="/" className="text-decoration-none text-muted fw-bold">
          ← Continue Shopping
        </Link>
      </div>

      <h2 className="fw-bold mb-4">Your Shopping Cart</h2>
      
      <div className="row">
        <div className="col-lg-8">
          {items.length === 0 ? (
            <div className="text-center py-5 bg-white rounded shadow-sm border">
              <p className="text-muted">Your cart is empty.</p>
              <Link to="/" className="btn btn-warning">Go Home & Browse</Link>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="card mb-3 shadow-sm border-0">
                <div className="card-body d-flex align-items-center">
                  
                  {/* 2. CLICKABLE IMAGE (Back to Item Detail) */}
                  <Link to={`/product/${item.productId || item.id}`}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="rounded me-3 shadow-sm" 
                      style={{ width: '80px', height: '80px', objectFit: 'cover', cursor: 'pointer' }} 
                    />
                  </Link>
                  
                  <div className="flex-grow-1">
                    {/* 3. CLICKABLE NAME (Back to Item Detail) */}
                    <Link to={`/product/${item.productId || item.id}`} className="text-decoration-none text-dark">
                      <h5 className="mb-1 fw-bold">{item.name}</h5>
                    </Link>
                    <p className="text-muted small mb-0">${item.price} each</p>
                  </div>

                  <div className="d-flex align-items-center">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => onUpdate(item.id, item.quantity - 1)}>-</button>
                    <span className="mx-3 fw-bold">{item.quantity}</span>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>
                  </div>

                  <div className="ms-4 text-end" style={{ width: '80px' }}>
                    <p className="fw-bold mb-0">${(item.price * item.quantity).toFixed(2)}</p>
                    <button className="btn btn-link btn-sm text-danger p-0 text-decoration-none" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-4">
            <h4 className="fw-bold mb-4">Order Summary</h4>
            <div className="d-flex justify-content-between mb-4">
              <span className="fw-bold">Total</span>
              <span className="fw-bold fs-4">${subtotal.toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-warning btn-lg w-100 fw-bold shadow-sm"
              onClick={handleCheckout}
              disabled={items.length === 0}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}