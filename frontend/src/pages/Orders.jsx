import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBox, FaTruck, FaCheckCircle, FaClock, FaEye } from 'react-icons/fa';
import { orderService } from '../services';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data.data || []);
      } catch (error) {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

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
        return <FaClock className="me-2" />;
      case 'Processing':
        return <FaBox className="me-2" />;
      case 'Shipped':
        return <FaTruck className="me-2" />;
      case 'Delivered':
        return <FaCheckCircle className="me-2" />;
      case 'Cancelled':
        return <FaCheckCircle className="me-2" />;
      default:
        return <FaBox className="me-2" />;
    }
  };

  const filteredOrders = filterStatus === 'All' 
    ? orders 
    : orders.filter(order => order.orderStatus === filterStatus);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h1 className="mb-4 fw-bold">My Orders</h1>

        {/* Filter */}
        <div className="mb-4">
          <div className="btn-group" role="group">
            {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
              <button
                key={status}
                type="button"
                className={`btn ${filterStatus === status ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {filteredOrders.length > 0 ? (
          <div className="row g-4">
            {filteredOrders.map((order) => (
              <div key={order._id} className="col-md-6 col-lg-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="fw-bold mb-1">Order #{order._id.slice(-8)}</h6>
                        <small className="text-muted">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                      {getStatusIcon(order.orderStatus)}
                      {getStatusBadge(order.orderStatus)}
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted">Items:</span>
                        <span className="fw-bold">{order.orderItems.length}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted">Total:</span>
                        <span className="fw-bold text-primary">${order.totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted">Payment:</span>
                        <span>{order.paymentMethod}</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Status:</span>
                        <span>{order.isPaid ? 'Paid' : 'Unpaid'}</span>
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      <Link to={`/order/${order._id}`} className="btn btn-primary btn-sm">
                        <FaEye className="me-2" />View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <FaBox className="text-muted mb-3" style={{ fontSize: '60px' }} />
            <h3>No orders found</h3>
            <p className="text-muted mb-4">
              {filterStatus === 'All' 
                ? "You haven't placed any orders yet." 
                : `No orders with status "${filterStatus}".`}
            </p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
