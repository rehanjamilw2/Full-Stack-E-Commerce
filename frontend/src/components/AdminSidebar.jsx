import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaHome, FaBox, FaShoppingCart, FaUsers, FaCog, FaEnvelope,
  FaBars, FaTimes, FaSignOutAlt, FaStore
} from 'react-icons/fa';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar } = useAdmin();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/admin/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/admin/products', icon: FaBox, label: 'Products' },
    { path: '/admin/orders', icon: FaShoppingCart, label: 'Orders' },
    { path: '/admin/messages', icon: FaEnvelope, label: 'Messages' },
    { path: '/admin/users', icon: FaUsers, label: 'Users' },
    { path: '/admin/settings', icon: FaCog, label: 'Settings' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  // Go to main site
  const handleGoToSite = () => {
    navigate('/');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="d-lg-none fixed-top bg-dark"
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            zIndex: 998,
            opacity: 0.5 
          }}
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`bg-dark min-vh-100 fixed-top transition-all ${
          sidebarOpen ? 'd-block' : 'd-none d-lg-block'
        }`}
        style={{
          width: sidebarOpen ? '260px' : '80px',
          zIndex: 999,
          transition: 'width 0.3s ease',
          overflow: 'hidden',
        }}
      >
        <div className="d-flex flex-column h-100">
          {/* Logo */}
          <div className="p-4 d-flex align-items-center justify-content-between">
            <Link to="/admin/dashboard" className="d-flex align-items-center text-white text-decoration-none">
              <FaStore className="fs-3 me-2" />
              {sidebarOpen && <span className="fs-5 fw-bold">Admin Panel</span>}
            </Link>
            <button
              className="btn btn-link text-white d-lg-none"
              onClick={toggleSidebar}
            >
              <FaTimes />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-grow-1 px-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`d-flex align-items-center py-3 px-3 mb-2 rounded text-decoration-none ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-white-50 hover:bg-dark hover:text-white'
                  }`}
                >
                  <Icon className="fs-5 me-3" style={{ minWidth: '20px' }} />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="p-3 border-top border-secondary">
            <Link
              to="/"
              className="d-flex align-items-center py-3 px-3 mb-2 rounded text-white-50 text-decoration-none hover:bg-dark hover:text-white"
            >
              <FaHome className="fs-5 me-3" style={{ minWidth: '20px' }} />
              {sidebarOpen && <span>Main Site</span>}
            </Link>
            <button
              onClick={handleLogout}
              className="d-flex align-items-center py-3 px-3 w-100 rounded text-white-50 text-decoration-none hover:bg-dark hover:text-white border-0 bg-transparent"
            >
              <FaSignOutAlt className="fs-5 me-3" style={{ minWidth: '20px' }} />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
