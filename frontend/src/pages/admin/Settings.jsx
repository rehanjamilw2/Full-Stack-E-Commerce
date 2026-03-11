import React, { useState } from 'react';
import { FaSave, FaBell, FaCreditCard, FaPalette } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    // General
    storeName: 'E-Shop',
    storeEmail: 'support@eshop.com',
    storePhone: '+1 (555) 123-4567',
    storeAddress: '123 Shopping St, City, Country',
    
    // Notification
    orderNotification: true,
    lowStockNotification: true,
    lowStockThreshold: 10,
    
    // Payment
    codEnabled: true,
    stripeEnabled: false,
    paypalEnabled: false,
    
    // Design
    primaryColor: '#2563eb',
    secondaryColor: '#1e40af',
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  const handleChange = (key, value) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div>
      <h4 className="mb-4">Admin Settings</h4>

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm">
            <div className="card-body p-0">
              <nav className="nav flex-column">
                <button
                  className={`nav-link text-start py-3 px-4 ${activeTab === 'general' ? 'active' : ''}`}
                  onClick={() => setActiveTab('general')}
                >
                  <FaSave className="me-2" /> General
                </button>
                <button
                  className={`nav-link text-start py-3 px-4 ${activeTab === 'notification' ? 'active' : ''}`}
                  onClick={() => setActiveTab('notification')}
                >
                  <FaBell className="me-2" /> Notifications
                </button>
                <button
                  className={`nav-link text-start py-3 px-4 ${activeTab === 'payment' ? 'active' : ''}`}
                  onClick={() => setActiveTab('payment')}
                >
                  <FaCreditCard className="me-2" /> Payment Methods
                </button>
                <button
                  className={`nav-link text-start py-3 px-4 ${activeTab === 'design' ? 'active' : ''}`}
                  onClick={() => setActiveTab('design')}
                >
                  <FaPalette className="me-2" /> Design
                </button>
              </nav>
            </div>
          </div>
        </div>

        <div className="col-md-9">
          <div className="card shadow-sm">
            <div className="card-body">
              {activeTab === 'general' && (
                <div>
                  <h5 className="mb-4">General Settings</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Store Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.storeName}
                        onChange={(e) => handleChange('storeName', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Store Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={settings.storeEmail}
                        onChange={(e) => handleChange('storeEmail', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Store Phone</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={settings.storePhone}
                        onChange={(e) => handleChange('storePhone', e.target.value)}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Store Address</label>
                      <input
                        type="text"
                        className="form-control"
                        value={settings.storeAddress}
                        onChange={(e) => handleChange('storeAddress', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notification' && (
                <div>
                  <h5 className="mb-4">Notification Settings</h5>
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.orderNotification}
                      onChange={(e) => handleChange('orderNotification', e.target.checked)}
                      id="orderNotification"
                    />
                    <label className="form-check-label" htmlFor="orderNotification">
                      Order Notifications
                    </label>
                    <p className="text-muted small">Receive notifications for new orders</p>
                  </div>

                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.lowStockNotification}
                      onChange={(e) => handleChange('lowStockNotification', e.target.checked)}
                      id="lowStockNotification"
                    />
                    <label className="form-check-label" htmlFor="lowStockNotification">
                      Low Stock Notifications
                    </label>
                    <p className="text-muted small">Get alerted when products are running low</p>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Low Stock Threshold</label>
                    <input
                      type="number"
                      className="form-control"
                      value={settings.lowStockThreshold}
                      onChange={(e) => handleChange('lowStockThreshold', parseInt(e.target.value))}
                    />
                    <p className="text-muted small">Alert when stock falls below this number</p>
                  </div>
                </div>
              )}

              {activeTab === 'payment' && (
                <div>
                  <h5 className="mb-4">Payment Methods</h5>
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.codEnabled}
                      onChange={(e) => handleChange('codEnabled', e.target.checked)}
                      id="codEnabled"
                    />
                    <label className="form-check-label" htmlFor="codEnabled">
                      Cash on Delivery (COD)
                    </label>
                  </div>

                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.stripeEnabled}
                      onChange={(e) => handleChange('stripeEnabled', e.target.checked)}
                      id="stripeEnabled"
                    />
                    <label className="form-check-label" htmlFor="stripeEnabled">
                      Stripe (Credit/Debit Card)
                    </label>
                    <p className="text-muted small">Requires Stripe API key configuration</p>
                  </div>

                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={settings.paypalEnabled}
                      onChange={(e) => handleChange('paypalEnabled', e.target.checked)}
                      id="paypalEnabled"
                    />
                    <label className="form-check-label" htmlFor="paypalEnabled">
                      PayPal
                    </label>
                    <p className="text-muted small">Requires PayPal API credentials</p>
                  </div>

                  <div className="alert alert-info mt-3">
                    <strong>Note:</strong> Payment gateway integration will be fully implemented in Phase 3.
                  </div>
                </div>
              )}

              {activeTab === 'design' && (
                <div>
                  <h5 className="mb-4">Design Settings</h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Primary Color</label>
                      <div className="d-flex align-items-center">
                        <input
                          type="color"
                          className="form-control form-control-color me-2"
                          value={settings.primaryColor}
                          onChange={(e) => handleChange('primaryColor', e.target.value)}
                          style={{ width: '60px', height: '40px' }}
                        />
                        <input
                          type="text"
                          className="form-control"
                          value={settings.primaryColor}
                          onChange={(e) => handleChange('primaryColor', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Secondary Color</label>
                      <div className="d-flex align-items-center">
                        <input
                          type="color"
                          className="form-control form-control-color me-2"
                          value={settings.secondaryColor}
                          onChange={(e) => handleChange('secondaryColor', e.target.value)}
                          style={{ width: '60px', height: '40px' }}
                        />
                        <input
                          type="text"
                          className="form-control"
                          value={settings.secondaryColor}
                          onChange={(e) => handleChange('secondaryColor', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="alert alert-info mt-3">
                    <strong>Note:</strong> Design customization will be fully implemented in Phase 3.
                  </div>
                </div>
              )}

              <div className="border-top pt-4 mt-4">
                <button className="btn btn-primary" onClick={handleSave}>
                  <FaSave className="me-2" /> Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
