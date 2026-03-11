import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { AdminProvider, useAdmin } from '../context/AdminContext';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const AdminLayoutContent = ({ title = 'Dashboard' }) => {
  const { sidebarOpen, toggleSidebar } = useAdmin();
  const location = useLocation();

  // Get page title from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('products')) return 'Products';
    if (path.includes('orders')) return 'Orders';
    if (path.includes('users')) return 'Users';
    if (path.includes('messages')) return 'Messages';
    if (path.includes('settings')) return 'Settings';
    return 'Dashboard';
  };

  const pageTitle = title || getPageTitle();

  return (
    <div className="d-flex">
      <AdminSidebar />
      <div
        className="flex-grow-1"
        style={{
          marginLeft: sidebarOpen ? '260px' : '80px',
          transition: 'margin-left 0.3s ease',
          minHeight: '100vh',
          backgroundColor: '#f8f9fa'
        }}
      >
        <AdminHeader title={pageTitle} />
        <main className="p-4" style={{ minHeight: 'calc(100vh - 70px)', overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const AdminLayout = ({ title }) => {
  const { user, loading } = useAuth();

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Check if user is admin
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <AdminProvider>
      <AdminLayoutContent title={title} />
    </AdminProvider>
  );
};

export default AdminLayout;
