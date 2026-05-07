import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function ProductDetail({ onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/products/${id}`)
      .then(res => res.json())
      .then(setProduct)
      .catch(err => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <div className="text-center mt-5">Loading product...</div>;

  return (
    <div className="bg-white p-4 shadow-sm rounded">
      <div className="mb-3">
        <button className="btn btn-link text-dark p-0 text-decoration-none" onClick={() => navigate(-1)}>
          ← Back to results
        </button>
      </div>
      
      <div className="row">
        {/* Left Side: Image */}
        <div className="col-md-5 text-center mb-4">
          <img src={product.image} className="img-fluid rounded shadow-sm" style={{maxHeight: '450px'}} alt={product.name} />
        </div>

        {/* Middle: Info */}
        <div className="col-md-4 border-end">
          <h2 className="fw-bold">{product.name}</h2>
          <div className="d-flex align-items-center mb-2">
            <span className="text-warning me-2">★★★★☆</span>
            <span className="text-primary small">{product.reviews ? product.reviews.length : 0} ratings</span>
          </div>
          <hr />
          <h3 className="text-success fw-bold">${product.price}</h3>
          <p className="text-muted">{product.description}</p>
        </div>

        {/* Right Side: Buy Box */}
        <div className="col-md-3">
          <div className="p-3 border rounded bg-light shadow-sm">
            <h4 className="text-success fw-bold">${product.price}</h4>
            <p className="mb-1 text-primary fw-bold">FREE delivery</p>
            {/* Show delivery date if it exists[cite: 10] */}
            <p className="fw-bold mb-3">{product.deliveryDate || "Arriving soon"}</p>
            
            <p className="text-danger fw-bold mb-3">In Stock</p>
            
            <button className="btn btn-warning w-100 rounded-pill fw-bold mb-2 shadow-sm" onClick={() => onAdd(product)}>
              Add to Cart
            </button>
            <button className="btn btn-secondary w-100 rounded-pill fw-bold shadow-sm">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Bottom: Reviews Section[cite: 5] */}
      <div className="mt-5 pt-4 border-top">
        <h4 className="fw-bold mb-4">Customer Reviews</h4>
        <div className="row">
          <div className="col-md-8">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev, index) => (
                <div key={index} className="mb-4 pb-3 border-bottom">
                  <div className="d-flex align-items-center mb-1">
                    <div className="rounded-circle bg-secondary me-2" style={{width: '32px', height: '32px'}}></div>
                    <span className="fw-bold">{rev.user}</span>
                  </div>
                  <div className="mb-1">
                    <span className="text-warning">{"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}</span>
                    <span className="ms-2 fw-bold small">Verified Purchase</span>
                  </div>
                  <p className="mb-0 text-dark">{rev.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-muted">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}