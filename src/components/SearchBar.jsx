import React from 'react';

const SearchBar = ({ onSearch }) => (
  <div className="input-group">
    <input 
      type="text" 
      className="form-control" 
      placeholder="Search products..." 
      onChange={(e) => onSearch(e.target.value)}
    />
    <button className="btn btn-warning">🔍</button>
  </div>
);

export default SearchBar;