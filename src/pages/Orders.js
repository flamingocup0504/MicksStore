import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from Port 5000 where our db.json is hosted
    fetch('http://localhost:5000/orders')
      .then(res => res.json())
      .then(data => {
        // Show newest orders first
        setOrders(Array.isArray(data) ? data.reverse() : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container py-5 text-center"><h4>Loading Mick's Orders...</h4></div>;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Your Orders</h2>

      {orders.length === 0 ? (
        <div className="card p-5 text-center shadow-sm border-0">
          <h5>No orders yet!</h5>
          <Link to="/" className="btn btn-warning mt-3">Start Shopping</Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="card shadow-sm mb-4 border-secondary-subtle">
            {/* Order Header */}
            <div className="card-header bg-light d-flex justify-content-between align-items-center py-3">
              <div>
                <small className="text-muted text-uppercase d-block">Order Placed</small>
                <strong>{order.date}</strong>
              </div>
              <div>
                <small className="text-muted text-uppercase d-block">Total</small>
                <strong>${order.total}</strong>
              </div>
              <div className="text-end">
                <small className="text-muted text-uppercase d-block">Order #</small>
                <strong>{order.id}</strong>
              </div>
            </div>

            {/* Order Body */}
            <div className="card-body">
              {order.items && order.items.map((item, idx) => (
                <div key={idx} className="d-flex align-items-center mb-3">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="rounded border me-3" 
                    style={{ width: '70px', height: '70px', objectFit: 'cover' }} 
                  />
                  <div className="flex-grow-1">
                    <h6 className="mb-0 fw-bold">{item.name}</h6>
                    <p className="text-muted mb-0 small">Quantity: {item.quantity}</p>
                  </div>
                  <div>
                    <Link to={`/product/${item.productId || item.id}`} className="btn btn-sm btn-outline-warning">
                      Buy it again
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Footer / Status */}
            <div className="card-footer bg-white border-top-0 pb-3">
              <button className="btn btn-sm btn-warning fw-bold px-4">Track Package</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}