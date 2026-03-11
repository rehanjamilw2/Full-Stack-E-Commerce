import React from 'react';
import { FaBars, FaBell, FaUserCircle } from 'react-icons/fa';
import { useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';

const AdminHeader = ({ title }) => {
  const { toggleSidebar } = useAdmin();
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm py-3 px-4 sticky-top">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <button
            className="btn btn-link text-dark me-3 d-lg-block"
            onClick={toggleSidebar}
          >
            <FaBars className="fs-4" />
          </button>
          <h4 className="mb-0 fw-bold">{title}</h4>
        </div>

        <div className="d-flex align-items-center gap-3">
          {/* Notifications */}
          <button className="btn btn-link position-relative text-dark">
            <FaBell className="fs-5" />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              3
            </span>
          </button>

          {/* User Profile */}
          <div className="d-flex align-items-center">
            <FaUserCircle className="fs-1 text-primary me-2" />
            <div className="d-none d-md-block">
              <div className="fw-bold">{user?.name}</div>
              <div className="small text-muted">{user?.role}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
