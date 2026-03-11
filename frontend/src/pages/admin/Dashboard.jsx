import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUsers, FaBox, FaShoppingCart, FaDollarSign,
  FaArrowUp, FaArrowDown, FaExclamationTriangle, FaClock
} from 'react-icons/fa';
import { adminService } from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getDashboardStats();
        setStats(data.data);
      } catch (error) {
        toast.error('Failed to load dashboard statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!stats) {
    return null;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FaUsers,
      color: 'primary',
      link: '/admin/users',
    },
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: FaBox,
      color: 'success',
      link: '/admin/products',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      icon: FaShoppingCart,
      color: 'info',
      link: '/admin/orders',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue}`,
      icon: FaDollarSign,
      color: 'warning',
      link: '/admin/orders',
    },
  ];

  return (
    <div>
      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="col-md-6 col-xl-3">
              <Link to={stat.link} className="text-decoration-none">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="text-muted mb-2">{stat.title}</h6>
                        <h3 className="fw-bold mb-0">{stat.value}</h3>
                      </div>
                      <div className={`bg-${stat.color} bg-opacity-10 rounded-circle p-3`}>
                        <Icon className={`fs-3 text-${stat.color}`} />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      <div className="row g-4">
        {/* Monthly Stats */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0 fw-bold">This Month</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-6">
                  <div className="p-3 bg-primary bg-opacity-10 rounded">
                    <div className="d-flex align-items-center mb-2">
                      <FaShoppingCart className="text-primary me-2" />
                      <span className="text-muted">Orders</span>
                    </div>
                    <h4 className="mb-0 fw-bold">{stats.monthlyOrders}</h4>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 bg-success bg-opacity-10 rounded">
                    <div className="d-flex align-items-center mb-2">
                      <FaDollarSign className="text-success me-2" />
                      <span className="text-muted">Revenue</span>
                    </div>
                    <h4 className="mb-0 fw-bold">${stats.monthlyRevenue}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Orders by Status */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0 fw-bold">Orders by Status</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {stats.ordersByStatus?.map((order, index) => (
                  <div key={index} className="col-6">
                    <div className="p-3 bg-light rounded">
                      <div className="text-muted small mb-1">{order._id}</div>
                      <h4 className="mb-0 fw-bold">{order.count}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-4">
        {/* Recent Orders */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-bold">Recent Orders</h5>
              <Link to="/admin/orders" className="btn btn-sm btn-primary">
                View All
              </Link>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4">Order ID</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders?.map((order) => (
                      <tr key={order._id}>
                        <td className="ps-4">
                          <Link to={`/admin/orders/${order._id}`} className="text-decoration-none">
                            #{order._id.slice(-8)}
                          </Link>
                        </td>
                        <td>{order.user?.name || 'N/A'}</td>
                        <td>${order.totalPrice.toFixed(2)}</td>
                        <td>
                          <span className={`badge bg-${
                            order.orderStatus === 'Delivered' ? 'success' :
                            order.orderStatus === 'Shipped' ? 'primary' :
                            order.orderStatus === 'Processing' ? 'info' :
                            order.orderStatus === 'Cancelled' ? 'danger' :
                            'warning'
                          }`}>
                            {order.orderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-bold">
                <FaExclamationTriangle className="text-warning me-2" />
                Low Stock
              </h5>
              <Link to="/admin/products" className="btn btn-sm btn-primary">
                View All
              </Link>
            </div>
            <div className="card-body p-0">
              {stats.lowStockProducts?.length > 0 ? (
                <div className="list-group list-group-flush">
                  {stats.lowStockProducts.map((product) => (
                    <div key={product._id} className="list-group-item px-4 py-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{product.name}</h6>
                          <small className="text-muted">Stock: {product.stock}</small>
                        </div>
                        <span className="badge bg-warning">{product.stock} left</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5 text-muted">
                  <FaBox className="fs-1 mb-3" />
                  <p>No low stock products</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
