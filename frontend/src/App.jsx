import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AdminLayout from './components/AdminLayout';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AddProduct from './pages/admin/AddProduct';
import EditProduct from './pages/admin/EditProduct';
import AdminOrders from './pages/admin/Orders';
import AdminUsers from './pages/admin/Users';
import AdminSettings from './pages/admin/Settings';
import AdminMessages from './pages/admin/Messages';
import Contact from './pages/Contact';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={
              <>
                <Navbar />
                <main className="flex-grow-1">
                  <Home />
                </main>
                <Footer />
              </>
            } />
            <Route path="/login" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><Login /></main>
                <Footer />
              </>
            } />
            <Route path="/register" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><Register /></main>
                <Footer />
              </>
            } />
            <Route path="/products" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><Products /></main>
                <Footer />
              </>
            } />
            <Route path="/product/:id" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><ProductDetails /></main>
                <Footer />
              </>
            } />
            
            <Route path="/profile" element={
              <>
                <Navbar />
                <main className="flex-grow-1">
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                </main>
                <Footer />
              </>
            } />
            
            <Route path="/cart" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><Cart /></main>
                <Footer />
              </>
            } />
            
            <Route path="/checkout" element={
              <>
                <Navbar />
                <main className="flex-grow-1">
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                </main>
                <Footer />
              </>
            } />
            
            <Route path="/orders" element={
              <>
                <Navbar />
                <main className="flex-grow-1">
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                </main>
                <Footer />
              </>
            } />
            
            <Route path="/order/:id" element={
              <>
                <Navbar />
                <main className="flex-grow-1">
                  <ProtectedRoute>
                    <OrderDetails />
                  </ProtectedRoute>
                </main>
                <Footer />
              </>
            } />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="products/add" element={<AddProduct />} />
              <Route path="products/edit/:id" element={<EditProduct />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Contact Page */}
            <Route path="/contact" element={
              <>
                <Navbar />
                <main className="flex-grow-1"><Contact /></main>
                <Footer />
              </>
            } />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
