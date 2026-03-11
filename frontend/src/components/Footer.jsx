import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">🛒 E-Shop</h5>
            <p className="text-muted">
              Your one-stop destination for quality products at great prices. 
              Shop with confidence and enjoy fast delivery.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-muted hover-white">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-muted hover-white">Products</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-muted hover-white">Contact Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/orders" className="text-muted hover-white">Orders</Link>
              </li>
              <li className="mb-2">
                <Link to="/profile" className="text-muted hover-white">Profile</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Customer Service</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2">📞 +1 (555) 123-4567</li>
              <li className="mb-2">✉️ support@eshop.com</li>
              <li className="mb-2">📍 123 Shopping St, City, Country</li>
            </ul>

            <div className="mt-3">
              <a href="#" className="text-muted me-3 fs-5"><FaFacebook /></a>
              <a href="#" className="text-muted me-3 fs-5"><FaTwitter /></a>
              <a href="#" className="text-muted me-3 fs-5"><FaInstagram /></a>
              <a href="#" className="text-muted fs-5"><FaLinkedin /></a>
            </div>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="row">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-muted mb-0">
              &copy; {new Date().getFullYear()} E-Shop. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <Link to="#" className="text-muted me-3">Privacy Policy</Link>
            <Link to="#" className="text-muted">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
