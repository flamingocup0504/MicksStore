import React, { useState, useEffect } from 'react';

export default function PromoBanner({ onCategorySelect }) {
  const [promos, setPromos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/promotions')
      .then(res => res.json())
      .then(data => setPromos(data))
      .catch(() => console.log("No promotions found"));
  }, []);

  useEffect(() => {
    if (promos.length > 0) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev === promos.length - 1 ? 0 : prev + 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [promos]);

  if (promos.length === 0) return null;

  return (
    <div className="carousel slide shadow-sm rounded-4 overflow-hidden mb-4 bg-dark">
      <div className="carousel-inner">
        {promos.map((promo, index) => (
          <div key={promo.id} className={`carousel-item ${index === activeIndex ? 'active' : ''}`}>
            {/* HEIGHT REDUCED TO 320px FOR A SLEEKER LOOK */}
            <div className="position-relative" style={{ height: '320px' }}>
              <img 
                src={promo.image} 
                className="d-block w-100 h-100" 
                alt={promo.title} 
                style={{ objectFit: 'cover', opacity: '0.5' }}
              />
              
              {/* Centered Content with adjusted spacing */}
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center h-100" 
                   style={{ top: 0, left: 0, right: 0, bottom: 0 }}>
                
                <div className="text-center p-2" style={{ maxWidth: '800px' }}>
                  <h2 className="fw-bold text-white display-5 mb-2">{promo.title}</h2>
                  <p className="fs-6 text-light mb-3 px-5" style={{ opacity: '0.9' }}>
                    {promo.description}
                  </p>
                  <button 
                    onClick={() => onCategorySelect(promo.categoryTarget)} 
                    className="btn btn-warning btn-md fw-bold px-4 py-2 shadow-sm rounded-pill"
                  >
                    Shop Now
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-control-prev" onClick={() => setActiveIndex(activeIndex === 0 ? promos.length - 1 : activeIndex - 1)}>
        <span className="carousel-control-prev-icon" style={{ width: '2rem', height: '2rem' }}></span>
      </button>
      <button className="carousel-control-next" onClick={() => setActiveIndex(activeIndex === promos.length - 1 ? 0 : activeIndex + 1)}>
        <span className="carousel-control-next-icon" style={{ width: '2rem', height: '2rem' }}></span>
      </button>
    </div>
  );
}