import React from 'react';

export default function CategoryBar({ categories, onSelectCategory, activeCategory }) {
  return (
    <div className="bg-dark text-white py-2 shadow-sm sticky-top" style={{ top: '56px', zIndex: 1020 }}>
      <div className="container d-flex gap-2 overflow-auto text-nowrap align-items-center no-scrollbar">
        <button 
          className={`btn btn-sm px-3 rounded-pill ${activeCategory === 'All' ? 'btn-warning text-dark' : 'btn-outline-light'}`}
          onClick={() => onSelectCategory('All')}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`btn btn-sm px-3 rounded-pill ${activeCategory === cat ? 'btn-warning text-dark' : 'btn-link text-white text-decoration-none'}`} 
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}