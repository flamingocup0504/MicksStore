import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

export default function Checkout() {
  const stripe = useStripe();
  const elements = useElements();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Pulling the cart data passed from the ShoppingCart component
  const { cartItems, total } = location.state || { cartItems: [], total: 0 };
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    const cardElement = elements.getElement(CardElement);

    // 1. Verify card with Stripe (Use 4242... for testing)
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      toast.error(error.message);
      setIsProcessing(false);
    } else {
      // 2. Payment Success -> Save Order to DB.json on Port 5000
      const newOrder = {
        id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        date: new Date().toLocaleDateString(),
        total: total,
        items: cartItems,
        paymentId: paymentMethod.id
      };

      try {
        await fetch('http://localhost:5000/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder)
        });

        // 3. Clear the Cart items one by one from server
        for (const item of cartItems) {
          await fetch(`http://localhost:5000/cart/${item.id}`, { method: 'DELETE' });
        }

        toast.success("Payment Successful! Order Placed.");
        navigate('/orders');
      } catch (err) {
        toast.error("Order saved failed, but payment was processed.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="container py-5">
      {/* BACK BUTTON */}
      <div className="mb-4">
        <Link to="/cart" className="text-decoration-none text-muted fw-bold">
          ← Back to Cart
        </Link>
      </div>

      <div className="row">
        {/* LEFT SIDE: PAYMENT FORM */}
        <div className="col-md-7">
          <div className="card shadow-sm p-4 border-0 rounded-4">
            <h3 className="fw-bold mb-4">Payment Information</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-semibold">Card Details</label>
                <div className="p-3 border rounded-3 bg-white shadow-sm">
                  <CardElement options={{ 
                    style: { base: { fontSize: '18px', color: '#424770' } } 
                  }} />
                </div>
              </div>
              <button 
                className="btn btn-warning btn-lg w-100 fw-bold py-3 shadow" 
                disabled={!stripe || isProcessing}
              >
                {isProcessing ? (
                  <span className="spinner-border spinner-border-sm me-2"></span>
                ) : `Confirm & Pay $${total}`}
              </button>
            </form>
            <div className="mt-3 text-center">
              <small className="text-muted italic">Test Card: 4242 4242 4242 4242</small>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: ITEM SUMMARY */}
        <div className="col-md-5">
          <div className="card shadow-sm p-4 border-0 rounded-4 bg-light">
            <h4 className="fw-bold mb-3">Order Summary</h4>
            <div className="overflow-auto" style={{ maxHeight: '400px' }}>
              {cartItems.length > 0 ? (
                cartItems.map((item, idx) => (
                  <div key={idx} className="d-flex align-items-center mb-3">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="rounded border me-3" 
                      style={{ width: '60px', height: '60px', objectFit: 'cover' }} 
                    />
                    <div className="flex-grow-1">
                      <p className="mb-0 fw-bold small">{item.name}</p>
                      <p className="text-muted mb-0 smallest">Qty: {item.quantity} × ${item.price}</p>
                    </div>
                    <div className="fw-bold small">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No items in summary</p>
              )}
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total Amount</span>
              <span className="text-primary">${total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}