import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FaBox, FaTruck, FaCheckCircle, FaClock, FaMapMarkerAlt, 
  FaCreditCard, FaArrowLeft, FaDownload 
} from 'react-icons/fa';
import { orderService } from '../services';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data.data);
      } catch (error) {
        toast.error('Order not found');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return <span className="badge bg-warning">{status}</span>;
      case 'Processing':
        return <span className="badge bg-info">{status}</span>;
      case 'Shipped':
        return <span className="badge bg-primary">{status}</span>;
      case 'Delivered':
        return <span className="badge bg-success">{status}</span>;
      case 'Cancelled':
        return <span className="badge bg-danger">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <FaClock className="me-2 fs-4" />;
      case 'Processing':
        return <FaBox className="me-2 fs-4" />;
      case 'Shipped':
        return <FaTruck className="me-2 fs-4" />;
      case 'Delivered':
        return <FaCheckCircle className="me-2 fs-4" />;
      case 'Cancelled':
        return <FaCheckCircle className="me-2 fs-4" />;
      default:
        return <FaBox className="me-2 fs-4" />;
    }
  };

  const handleCancelOrder = async () => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await orderService.cancelOrder(id);
        toast.success('Order cancelled successfully');
        setOrder({ ...order, orderStatus: 'Cancelled' });
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to cancel order');
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!order) {
    return null;
  }

  return (
    <div className="bg-light py-5">
      <div className="container">
        {/* Back Button */}
        <Link to="/orders" className="btn btn-outline-secondary mb-4">
          <FaArrowLeft className="me-2" />Back to Orders
        </Link>

        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <div className="row align-items-center mb-4">
              <div className="col-md-8">
                <h2 className="fw-bold mb-2">Order #{order._id.slice(-8)}</h2>
                <p className="text-muted mb-0">
                  Placed on {new Date(order.createdAt).toLocaleDateString()} at{' '}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <div className="col-md-4 text-md-end">
                <div className="d-flex align-items-center justify-content-md-end mb-2">
                  {getStatusIcon(order.orderStatus)}
                  {getStatusBadge(order.orderStatus)}
                </div>
                {order.trackingNumber && (
                  <small className="text-muted">
                    Tracking: <strong>{order.trackingNumber}</strong>
                  </small>
                )}
              </div>
            </div>

            {/* Order Progress */}
            <div className="order-progress mb-4">
              <div className="row">
                <div className="col">
                  <div className={`text-center ${['Pending', 'Processing', 'Shipped', 'Delivered'].includes(order.orderStatus) ? 'text-success' : 'text-muted'}`}>
                    <FaCheckCircle className="fs-3 mb-2" />
                    <small>Order Placed</small>
                  </div>
                </div>
                <div className="col">
                  <div className={`text-center ${['Processing', 'Shipped', 'Delivered'].includes(order.orderStatus) ? 'text-success' : 'text-muted'}`}>
                    <FaBox className="fs-3 mb-2" />
                    <small>Processing</small>
                  </div>
                </div>
                <div className="col">
                  <div className={`text-center ${['Shipped', 'Delivered'].includes(order.orderStatus) ? 'text-success' : 'text-muted'}`}>
                    <FaTruck className="fs-3 mb-2" />
                    <small>Shipped</small>
                  </div>
                </div>
                <div className="col">
                  <div className={`text-center ${order.orderStatus === 'Delivered' ? 'text-success' : 'text-muted'}`}>
                    <FaCheckCircle className="fs-3 mb-2" />
                    <small>Delivered</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8">
            {/* Order Items */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-4">Order Items</h5>
                {order.orderItems.map((item, index) => (
                  <div key={index} className="d-flex align-items-center mb-4 pb-4 border-bottom">
                    <img
                      src={item.image || 'https://via.placeholder.com/100x100'}
                      alt={item.name}
                      className="rounded me-4"
                      style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                    />
                    <div className="flex-grow-1">
                      <Link to={`/product/${item.product}`} className="text-decoration-none text-dark">
                        <h6 className="fw-bold mb-1">{item.name}</h6>
                      </Link>
                      <p className="text-muted small mb-1">Quantity: {item.quantity}</p>
                      <p className="text-primary fw-bold mb-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="text-end">
                      <p className="h5 fw-bold text-primary mb-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-4">
                  <FaMapMarkerAlt className="me-2" />Shipping Address
                </h5>
                <address className="mb-0">
                  <strong>{order.shippingAddress.fullName}</strong><br />
                  {order.shippingAddress.street}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                  {order.shippingAddress.country}<br />
                  <abbr title="Phone">Phone:</abbr> {order.shippingAddress.phone}
                </address>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            {/* Order Summary */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="fw-bold mb-4">Order Summary</h5>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Items</span>
                  <span>${order.itemsPrice.toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Shipping</span>
                  <span>${order.shippingPrice.toFixed(2)}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Tax</span>
                  <span>${order.taxPrice.toFixed(2)}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <span className="h5 fw-bold">Total</span>
                  <span className="h4 fw-bold text-primary">${order.totalPrice.toFixed(2)}</span>
                </div>

                <div className="mb-3">
                  <strong>Payment Method:</strong>
                  <div className="d-flex align-items-center mt-2">
                    {order.paymentMethod === 'COD' && <FaClock className="me-2 text-success" />}
                    {order.paymentMethod === 'Card' && <FaCreditCard className="me-2 text-primary" />}
                    {order.paymentMethod === 'PayPal' && <FaCreditCard className="me-2 text-primary" />}
                    <span>{order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod}</span>
                  </div>
                </div>

                <div className="mb-3">
                  <strong>Payment Status:</strong>
                  <div className="mt-2">
                    {order.isPaid ? (
                      <span className="badge bg-success">Paid</span>
                    ) : (
                      <span className="badge bg-warning">Unpaid</span>
                    )}
                  </div>
                </div>

                {order.isPaid && order.paidAt && (
                  <div className="mb-3">
                    <strong>Paid On:</strong>
                    <div className="text-muted">
                      {new Date(order.paidAt).toLocaleDateString()}
                    </div>
                  </div>
                )}

                {order.isDelivered && order.deliveredAt && (
                  <div className="mb-3">
                    <strong>Delivered On:</strong>
                    <div className="text-muted">
                      {new Date(order.deliveredAt).toLocaleDateString()}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            {order.orderStatus === 'Pending' && (
              <div className="card shadow-sm">
                <div className="card-body">
                  <button className="btn btn-danger w-100" onClick={handleCancelOrder}>
                    Cancel Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
