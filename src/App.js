import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'; 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// STRIPE IMPORTS
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Components
import NavBar from './components/NavBar';
import Card from './components/Card';
import ShoppingCart from './components/ShoppingCart';
import ProductDetail from './components/ProductDetail';
import Profile from './pages/Profile';
import CategoryBar from './components/CategoryBar';
import PromoBanner from './components/PromoBanner';
import Footer from './components/Footer';
import Orders from './pages/Orders';
import Payments from './pages/Payments';
import Checkout from './pages/Checkout';
import MicksPlus from './pages/MicksPlus';
import Login from './pages/Login';
import Security from './pages/Security';
import Signup from './pages/Signup';

// INITIALIZE STRIPE 
const stripePromise = loadStripe('pk_test_51TUHirPrTrb2Ca2AOXPplWbAgb1gN8cYkBqSZI7giXzADepAzBvl1nY65FQrsxWc4dnxL1WU8KDxjtOuS0qrhpOD00lL4BVUhf');

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const API_URL = 'http://localhost:5000';

  useEffect(() => {
    const syncData = () => {
      fetch(`${API_URL}/products`)
        .then(res => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then(data => setProducts(data))
        .catch(err => console.error("Fetch error:", err));

      fetch(`${API_URL}/cart`)
        .then(res => res.json())
        .then(setCart)
        .catch(() => console.log("Cart is empty or server unreachable"));
    };

    syncData();
    const interval = setInterval(syncData, 3000);
    return () => clearInterval(interval);
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category).filter(Boolean))];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
      fetch(`${API_URL}/cart/${existingItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: existingItem.quantity + 1 })
      })
      .then(res => res.json())
      .then(updated => {
        setCart(cart.map(item => item.id === updated.id ? updated : item));
        toast.info(`Increased quantity of ${product.name}`);
      });
    } else {
      const cartItem = { ...product, productId: product.id, quantity: 1 };
      fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartItem)
      })
      .then(res => res.json())
      .then(newItem => {
        setCart([...cart, newItem]);
        toast.success(`${product.name} added to cart!`);
      });
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(id);
    fetch(`${API_URL}/cart/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: newQuantity })
    })
    .then(res => res.json())
    .then(updated => setCart(cart.map(item => item.id === id ? updated : item)));
  };

  const removeFromCart = (id) => {
    fetch(`${API_URL}/cart/${id}`, { method: 'DELETE' })
      .then(() => {
        setCart(cart.filter(item => item.id !== id));
        toast.error("Item removed from cart");
      });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100 bg-light">
        
        <div className="custom-navbar">
          <NavBar 
            cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
            onSearch={setSearchQuery} 
          />
        </div>
        
        <div className="custom-category-bar">
          <CategoryBar 
            categories={categories.filter(c => c !== "All")} 
            onSelectCategory={setSelectedCategory} 
            activeCategory={selectedCategory}
          />
        </div>
        
        <ToastContainer position="bottom-right" autoClose={2000} />
        
        <main className="flex-grow-1 container mt-2">
          <Routes>
            <Route path="/" element={
              <>
                {/* 1. Passed onCategorySelect here to make the Shop Now button work */}
                <PromoBanner onCategorySelect={setSelectedCategory} />
                
                <div className="row mt-4">
                  <div className="col-12 mb-3 d-flex justify-content-between align-items-center">
                    <h3 className="fw-bold">
                        {selectedCategory === 'All' ? "Featured Items" : selectedCategory}
                    </h3>
                    <button 
                        className="btn btn-sm btn-link text-decoration-none"
                        onClick={() => setSelectedCategory('All')}
                        style={{ display: selectedCategory === 'All' ? 'none' : 'block' }}
                    >
                        Clear Filter
                    </button>
                    <span className="text-muted">{filteredProducts.length} items found</span>
                  </div>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map(p => (
                      <div className="col-6 col-md-4 col-lg-3 mb-4" key={p.id}>
                        <Card product={p} onAdd={addToCart} />
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-5">
                      <h5>Waiting for server connection...</h5>
                    </div>
                  )}
                </div>
              </>
            } />
            <Route path="/profile" element={<Profile />} />
            <Route path="/micks-plus" element={<MicksPlus />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/login" element={<Login />} />
            <Route path="/security" element={<Security />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* 2. Wrapped Payments in Elements for the "Add Card" feature */}
            <Route path="/payments" element={
              <Elements stripe={stripePromise}>
                <Payments />
              </Elements>
            } />
            
            <Route path="/product/:id" element={<ProductDetail onAdd={addToCart} />} />
            <Route path="/cart" element={
              <ShoppingCart items={cart} onUpdate={updateQuantity} onRemove={removeFromCart} />
            } />

            <Route path="/checkout" element={
              <Elements stripe={stripePromise}>
                <Checkout />
              </Elements>
            } />

          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;