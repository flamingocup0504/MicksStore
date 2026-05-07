import React from 'react';
import { Link } from 'react-router-dom';

export default function Card({ product, onAdd }) {
  // Real-time fix: Append a timestamp to the image URL. 
  // This forces the browser to re-download the image if you change the link in db.json.
  const cacheBuster = `v=${new Date().getTime()}`;
  const imageUrl = product.image 
    ? `${product.image}${product.image.includes('?') ? '&' : '?'}${cacheBuster}`
    : 'https://via.placeholder.com/180';

  return (
    <div className="card h-100 border-0 shadow-sm hover-shadow transition-all">
      <Link to={`/product/${product.id}`} className="text-decoration-none">
        <div style={{ height: '180px', overflow: 'hidden' }}>
          <img 
            src={imageUrl} 
            className="card-img-top h-100 w-100" 
            style={{ objectFit: 'cover' }} 
            alt={product.name} 
          />
        </div>
      </Link>
      <div className="card-body d-flex flex-column p-3">
        <div className="mb-1">
          <span className="badge bg-secondary-subtle text-secondary small uppercase">{product.category}</span>
        </div>
        <h6 className="card-title fw-bold text-dark mb-1 text-truncate">{product.name}</h6>
        <p className="card-text small text-muted mb-2 text-truncate-2" style={{ height: '40px', fontSize: '0.85rem' }}>
          {product.description}
        </p>
        <div className="mt-auto">
          <div className="d-flex align-items-center mb-2">
            <span className="h5 fw-bold mb-0 text-primary">${product.price}</span>
          </div>
          <p className="text-success small mb-3 fw-bold">
            Delivery: {product.deliveryDate || "Soon"}
          </p>
          <button 
            className="btn btn-warning w-100 fw-bold btn-sm rounded-pill" 
            onClick={() => onAdd(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}