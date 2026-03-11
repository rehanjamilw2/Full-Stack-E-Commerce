import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronRight, FaTruck, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import { productService } from '../services';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const data = await productService.getFeaturedProducts();
        setFeaturedProducts(data.data || []);
      } catch (error) {
        toast.error('Failed to load featured products');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Welcome to E-Shop
                <br />
                <span className="text-warning">Your Shopping Destination</span>
              </h1>
              <p className="lead mb-4">
                Discover amazing products at unbeatable prices. Shop now and enjoy 
                exclusive deals and fast delivery.
              </p>
              <div className="d-flex gap-3">
                <Link to="/products" className="btn btn-warning btn-lg">
                  Shop Now <FaChevronRight className="ms-2" />
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg">
                  Sign Up
                </Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop"
                alt="Shopping"
                className="img-fluid rounded-3 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="text-center p-4">
                <FaTruck className="fs-1 text-primary mb-3" />
                <h5>Free Shipping</h5>
                <p className="text-muted">On orders over $100</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <FaShieldAlt className="fs-1 text-primary mb-3" />
                <h5>Secure Payment</h5>
                <p className="text-muted">100% secure transactions</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <FaHeadset className="fs-1 text-primary mb-3" />
                <h5>24/7 Support</h5>
                <p className="text-muted">Dedicated customer support</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="text-center p-4">
                <FaChevronRight className="fs-1 text-primary mb-3" />
                <h5>Easy Returns</h5>
                <p className="text-muted">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Featured Products</h2>
          
          {loading ? (
            <LoadingSpinner />
          ) : featuredProducts.length > 0 ? (
            <div className="row g-4">
              {featuredProducts.map((product) => (
                <div key={product._id} className="col-md-6 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">No featured products available</p>
              <Link to="/products" className="btn btn-primary mt-3">
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Shop by Category</h2>
          <div className="row g-4">
            {['Electronics', 'Clothing', 'Home & Kitchen', 'Sports', 'Books', 'Beauty'].map((category) => (
              <div key={category} className="col-6 col-md-4 col-lg-2">
                <Link
                  to={`/products?category=${category}`}
                  className="card text-center p-4 hover-shadow"
                >
                  <div className="card-body">
                    <h6 className="card-title mb-0">{category}</h6>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-4">Subscribe to Our Newsletter</h2>
          <p className="lead mb-4">Get the latest updates on new products and upcoming sales</p>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
                <button className="btn btn-warning" type="button">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
