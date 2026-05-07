import React, { useState, useEffect } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

export default function Payments() {
  const [methods, setMethods] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  
  const API_URL = 'http://localhost:5000/paymentMethods';

  // 1. Load saved payment methods
  const fetchMethods = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setMethods(Array.isArray(data) ? data : []))
      .catch(() => setMethods([]));
  };

  useEffect(() => {
    fetchMethods();
  }, []);

  // 2. Add New Payment Method
  const handleAddCard = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });

    if (error) {
      toast.error(error.message);
    } else {
      const newCard = {
        id: paymentMethod.id,
        brand: paymentMethod.card.brand,
        last4: paymentMethod.card.last4,
        expMonth: paymentMethod.card.exp_month,
        expYear: paymentMethod.card.exp_year,
        isDefault: methods.length === 0 // Default if it's the first card
      };

      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCard)
      });

      toast.success("Card added successfully!");
      setIsAdding(false);
      fetchMethods();
    }
  };

  // 3. Remove Payment Method
  const removeMethod = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    toast.error("Card removed");
    fetchMethods();
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Payment Methods</h2>
        <button 
          className={`btn ${isAdding ? 'btn-secondary' : 'btn-dark'}`} 
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? 'Cancel' : '+ Add New Card'}
        </button>
      </div>

      {/* ADD CARD FORM */}
      {isAdding && (
        <div className="card shadow-sm border-0 p-4 mb-5 bg-light rounded-4">
          <h5 className="fw-bold mb-3">Add a Credit or Debit Card</h5>
          <form onSubmit={handleAddCard} style={{ maxWidth: '500px' }}>
            <div className="p-3 border rounded-3 bg-white mb-3">
              <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
            </div>
            <button className="btn btn-warning fw-bold px-4" disabled={!stripe}>
              Save Card
            </button>
          </form>
        </div>
      )}

      {/* SAVED CARDS LIST */}
      <div className="row">
        {methods.length === 0 ? (
          <div className="col-12 text-center py-4">
            <p className="text-muted">No saved payment methods.</p>
          </div>
        ) : (
          methods.map((method) => (
            <div key={method.id} className="col-md-6 mb-3">
              <div className="card shadow-sm border-0 rounded-4">
                <div className="card-body d-flex justify-content-between align-items-center p-4">
                  <div className="d-flex align-items-center">
                    <div className="bg-light p-3 rounded-3 me-3">
                      <i className="bi bi-credit-card-2-front fs-3 text-secondary"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold text-capitalize">
                        {method.brand} •••• {method.last4}
                      </h6>
                      <small className="text-muted">Expires {method.expMonth}/{method.expYear}</small>
                      {method.isDefault && (
                        <span className="badge bg-success-subtle text-success ms-2">Default</span>
                      )}
                    </div>
                  </div>
                  <button 
                    className="btn btn-outline-danger btn-sm border-0" 
                    onClick={() => removeMethod(method.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}