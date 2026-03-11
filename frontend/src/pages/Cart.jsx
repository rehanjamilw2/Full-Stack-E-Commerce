import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaTrash, FaMinus, FaPlus, FaArrowRight } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();
  const navigate = useNavigate();

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity >= 1) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemove = (productId, productName) => {
    removeFromCart(productId);
    toast.success(`${productName} removed from cart`);
  };

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-light py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 text-center py-5">
              <FaShoppingCart className="text-muted mb-4" style={{ fontSize: '80px' }} />
              <h2 className="mb-3">Your cart is empty</h2>
              <p className="text-muted mb-4">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Link to="/products" className="btn btn-primary btn-lg">
                Start Shopping <FaArrowRight className="ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h1 className="mb-4 fw-bold">Shopping Cart ({getCartCount()} items)</h1>

        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                {cartItems.map((item) => (
                  <div key={item._id} className="row align-items-center mb-4 pb-4 border-bottom">
                    <div className="col-md-2">
                      <img
                        src={item.images?.[0]?.url || 'https://via.placeholder.com/100x100'}
                        alt={item.name}
                        className="img-fluid rounded"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="col-md-4">
                      <Link to={`/product/${item._id}`} className="text-decoration-none text-dark">
                        <h6 className="fw-bold mb-1">{item.name}</h6>
                      </Link>
                      <p className="text-muted small mb-0">{item.category}</p>
                    </div>
                    <div className="col-md-2">
                      <div className="d-flex align-items-center">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                        >
                          <FaMinus />
                        </button>
                        <input
                          type="number"
                          className="form-control form-control-sm mx-2 text-center"
                          value={item.quantity}
                          onChange={(e) => handleUpdateQuantity(item._id, parseInt(e.target.value) || 1)}
                          min="1"
                          max={item.stock}
                          style={{ width: '60px' }}
                        />
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2">
                      <div className="fw-bold">
                        ${((item.discountPrice || item.price) * item.quantity).toFixed(2)}
                      </div>
                      <small className="text-muted">
                        ${(item.discountPrice || item.price).toFixed(2)} each
                      </small>
                    </div>
                    <div className="col-md-2">
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemove(item._id, item.name)}
                      >
                        <FaTrash className="me-1" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link to="/products" className="btn btn-outline-primary">
              Continue Shopping
            </Link>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="fw-bold mb-4">Order Summary</h5>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-bold">${getCartTotal().toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="fw-bold">
                    {getCartTotal() > 100 ? 'Free' : '$10.00'}
                  </span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Tax (10%)</span>
                  <span className="fw-bold">${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <span className="h5 fw-bold">Total</span>
                  <span className="h4 fw-bold text-primary">
                    ${(getCartTotal() * 1.1 + (getCartTotal() > 100 ? 0 : 10)).toFixed(2)}
                  </span>
                </div>

                <div className="d-grid gap-2">
                  <button className="btn btn-primary btn-lg" onClick={handleCheckout}>
                    Proceed to Checkout <FaArrowRight className="ms-2" />
                  </button>
                </div>

                <div className="mt-4">
                  <div className="alert alert-info small mb-0">
                    <strong>Free shipping</strong> on orders over $100
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
