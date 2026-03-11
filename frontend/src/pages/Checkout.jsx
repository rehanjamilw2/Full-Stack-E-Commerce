import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FaCreditCard, FaMoneyBillWave, FaPaypal, FaCheckCircle } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services';
import { toast } from 'react-toastify';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const formik = useFormik({
    initialValues: {
      fullName: user?.name || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      country: user?.address?.country || '',
      phone: user?.phone || '',
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required('Full name is required'),
      street: Yup.string().required('Street address is required'),
      city: Yup.string().required('City is required'),
      state: Yup.string().required('State is required'),
      zipCode: Yup.string().required('ZIP code is required'),
      country: Yup.string().required('Country is required'),
      phone: Yup.string().required('Phone number is required'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const itemsPrice = getCartTotal();
        const shippingPrice = itemsPrice > 100 ? 0 : 10;
        const taxPrice = itemsPrice * 0.1;
        const totalPrice = itemsPrice + shippingPrice + taxPrice;

        const orderData = {
          orderItems: cartItems.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            image: item.images?.[0]?.url || '',
            price: item.discountPrice || item.price,
            product: item._id,
          })),
          shippingAddress: {
            fullName: values.fullName,
            street: values.street,
            city: values.city,
            state: values.state,
            zipCode: values.zipCode,
            country: values.country,
            phone: values.phone,
          },
          paymentMethod,
        };

        const response = await orderService.createOrder(orderData);
        
        clearCart();
        toast.success('Order placed successfully!');
        navigate(`/order/${response.data._id}`);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to place order');
      } finally {
        setLoading(false);
      }
    },
  });

  const itemsPrice = getCartTotal();
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = itemsPrice * 0.1;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h1 className="mb-4 fw-bold">Checkout</h1>

        <form onSubmit={formik.handleSubmit}>
          <div className="row">
            <div className="col-lg-8">
              {/* Shipping Information */}
              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="fw-bold mb-4">Shipping Information</h5>
                  
                  <div className="row">
                    <div className="col-md-12 mb-3">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.fullName && formik.errors.fullName ? 'is-invalid' : ''}`}
                        name="fullName"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.fullName && formik.errors.fullName && (
                        <div className="invalid-feedback">{formik.errors.fullName}</div>
                      )}
                    </div>

                    <div className="col-md-12 mb-3">
                      <label className="form-label">Street Address</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.street && formik.errors.street ? 'is-invalid' : ''}`}
                        name="street"
                        value={formik.values.street}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.street && formik.errors.street && (
                        <div className="invalid-feedback">{formik.errors.street}</div>
                      )}
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.city && formik.errors.city ? 'is-invalid' : ''}`}
                        name="city"
                        value={formik.values.city}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.city && formik.errors.city && (
                        <div className="invalid-feedback">{formik.errors.city}</div>
                      )}
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label">State</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.state && formik.errors.state ? 'is-invalid' : ''}`}
                        name="state"
                        value={formik.values.state}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.state && formik.errors.state && (
                        <div className="invalid-feedback">{formik.errors.state}</div>
                      )}
                    </div>

                    <div className="col-md-4 mb-3">
                      <label className="form-label">ZIP Code</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.zipCode && formik.errors.zipCode ? 'is-invalid' : ''}`}
                        name="zipCode"
                        value={formik.values.zipCode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.zipCode && formik.errors.zipCode && (
                        <div className="invalid-feedback">{formik.errors.zipCode}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Country</label>
                      <input
                        type="text"
                        className={`form-control ${formik.touched.country && formik.errors.country ? 'is-invalid' : ''}`}
                        name="country"
                        value={formik.values.country}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.country && formik.errors.country && (
                        <div className="invalid-feedback">{formik.errors.country}</div>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`}
                        name="phone"
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.phone && formik.errors.phone && (
                        <div className="invalid-feedback">{formik.errors.phone}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h5 className="fw-bold mb-4">Payment Method</h5>
                  
                  <div className="row g-3">
                    <div className="col-md-4">
                      <div
                        className={`card cursor-pointer ${paymentMethod === 'COD' ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                        onClick={() => setPaymentMethod('COD')}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="card-body text-center">
                          <FaMoneyBillWave className="fs-1 mb-2 text-success" />
                          <h6 className="card-title mb-0">Cash on Delivery</h6>
                          {paymentMethod === 'COD' && <FaCheckCircle className="text-primary mt-2" />}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div
                        className={`card cursor-pointer ${paymentMethod === 'Card' ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                        onClick={() => setPaymentMethod('Card')}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="card-body text-center">
                          <FaCreditCard className="fs-1 mb-2 text-primary" />
                          <h6 className="card-title mb-0">Card Payment</h6>
                          {paymentMethod === 'Card' && <FaCheckCircle className="text-primary mt-2" />}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div
                        className={`card cursor-pointer ${paymentMethod === 'PayPal' ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                        onClick={() => setPaymentMethod('PayPal')}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="card-body text-center">
                          <FaPaypal className="fs-1 mb-2 text-primary" />
                          <h6 className="card-title mb-0">PayPal</h6>
                          {paymentMethod === 'PayPal' && <FaCheckCircle className="text-primary mt-2" />}
                        </div>
                      </div>
                    </div>
                  </div>

                  {paymentMethod === 'Card' && (
                    <div className="mt-4 p-3 bg-light rounded">
                      <p className="text-muted small mb-0">
                        <strong>Note:</strong> Card payment integration will be implemented in the next phase.
                        For now, please select Cash on Delivery.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'PayPal' && (
                    <div className="mt-4 p-3 bg-light rounded">
                      <p className="text-muted small mb-0">
                        <strong>Note:</strong> PayPal integration will be implemented in the next phase.
                        For now, please select Cash on Delivery.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="col-lg-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="fw-bold mb-4">Order Summary</h5>

                  <div className="mb-4" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {cartItems.map((item) => (
                      <div key={item._id} className="d-flex align-items-center mb-3 pb-3 border-bottom">
                        <img
                          src={item.images?.[0]?.url || 'https://via.placeholder.com/60x60'}
                          alt={item.name}
                          className="rounded me-3"
                          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        />
                        <div className="flex-grow-1">
                          <h6 className="mb-0 small">{item.name}</h6>
                          <small className="text-muted">Qty: {item.quantity}</small>
                        </div>
                        <div className="fw-bold">
                          ${((item.discountPrice || item.price) * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Subtotal</span>
                    <span className="fw-bold">${itemsPrice.toFixed(2)}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Shipping</span>
                    <span className="fw-bold">{shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}</span>
                  </div>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Tax (10%)</span>
                    <span className="fw-bold">${taxPrice.toFixed(2)}</span>
                  </div>

                  <hr />

                  <div className="d-flex justify-content-between mb-4">
                    <span className="h5 fw-bold">Total</span>
                    <span className="h4 fw-bold text-primary">${totalPrice.toFixed(2)}</span>
                  </div>

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" />
                          Processing...
                        </>
                      ) : (
                        `Place Order - $${totalPrice.toFixed(2)}`
                      )}
                    </button>
                  </div>

                  <div className="mt-3">
                    <div className="alert alert-info small mb-0">
                      <strong>Free shipping</strong> on orders over $100
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
