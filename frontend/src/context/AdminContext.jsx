import { createContext, useState, useContext } from 'react';
import { useAuth } from './AuthContext';

const AdminContext = createContext(null);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const isAdmin = user?.role === 'admin';

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const value = {
    isAdmin,
    sidebarOpen,
    toggleSidebar,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};
