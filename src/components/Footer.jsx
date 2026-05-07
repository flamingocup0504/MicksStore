import React from 'react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-dark text-white pt-5 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="fw-bold text-warning mb-3">Mick's Store</h5>
            <p className="small text-muted">A senior capstone project exploring full-stack React and Data Science principles at Saint Joseph's University.</p>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Get to Know Us</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover-link">Careers at Mick's</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover-link">Privacy Policy</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover-link">Mick Plus Terms</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Connect</h6>
            <div className="d-flex flex-column gap-2">
              <a href="https://www.linkedin.com/in/mikael-alling-66a738329/" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-light text-start">LinkedIn Profile</a>
            </div>
          </div>
        </div>
        <hr className="mt-5 border-secondary" />
        <div className="pb-4 d-flex justify-content-between align-items-center">
          <p className="small text-muted mb-0">© 2026 Mick's Store. Built for academic purposes.</p>
          <button className="btn btn-link text-white text-decoration-none small p-0" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}