import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock } from 'react-icons/fa';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  // Profile Form
  const profileFormik = useFormik({
    initialValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zipCode: user?.address?.zipCode || '',
      country: user?.address?.country || '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required').min(2),
      email: Yup.string().email('Invalid email').required('Email is required'),
      phone: Yup.string(),
      street: Yup.string(),
      city: Yup.string(),
      state: Yup.string(),
      zipCode: Yup.string(),
      country: Yup.string(),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const { street, city, state, zipCode, country, ...userData } = values;
        const updateData = {
          ...userData,
          address: { street, city, state, zipCode, country },
        };
        const data = await authService.updateProfile(updateData);
        updateUser(data.data);
        toast.success('Profile updated successfully!');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Update failed');
      } finally {
        setLoading(false);
      }
    },
  });

  // Password Change Form
  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required('Current password is required'),
      newPassword: Yup.string()
        .required('New password is required')
        .min(6, 'Password must be at least 6 characters'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('newPassword'), null], 'Passwords must match'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await authService.changePassword({
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
        });
        toast.success('Password changed successfully!');
        passwordFormik.resetForm();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Password change failed');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="bg-light py-5">
      <div className="container">
        <h1 className="text-center mb-5 fw-bold">My Profile</h1>

        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="card shadow-sm">
              <div className="card-body text-center">
                <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{ width: '100px', height: '100px', fontSize: '40px' }}>
                  <FaUser />
                </div>
                <h5 className="fw-bold">{user?.name}</h5>
                <p className="text-muted small mb-0">{user?.email}</p>
                <span className="badge bg-primary mt-2">{user?.role}</span>
              </div>
            </div>
          </div>

          <div className="col-md-9">
            <div className="card shadow-sm">
              <div className="card-body">
                <ul className="nav nav-tabs mb-4" role="tablist">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
                      onClick={() => setActiveTab('profile')}
                    >
                      Profile Information
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${activeTab === 'password' ? 'active' : ''}`}
                      onClick={() => setActiveTab('password')}
                    >
                      Change Password
                    </button>
                  </li>
                </ul>

                {activeTab === 'profile' && (
                  <form onSubmit={profileFormik.handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          <FaUser className="me-2" />Full Name
                        </label>
                        <input
                          type="text"
                          className={`form-control ${profileFormik.touched.name && profileFormik.errors.name ? 'is-invalid' : ''}`}
                          name="name"
                          value={profileFormik.values.name}
                          onChange={profileFormik.handleChange}
                          onBlur={profileFormik.handleBlur}
                        />
                        {profileFormik.touched.name && profileFormik.errors.name && (
                          <div className="invalid-feedback">{profileFormik.errors.name}</div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          <FaEnvelope className="me-2" />Email
                        </label>
                        <input
                          type="email"
                          className={`form-control ${profileFormik.touched.email && profileFormik.errors.email ? 'is-invalid' : ''}`}
                          name="email"
                          value={profileFormik.values.email}
                          onChange={profileFormik.handleChange}
                          onBlur={profileFormik.handleBlur}
                          disabled
                        />
                        <small className="text-muted">Email cannot be changed</small>
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          <FaPhone className="me-2" />Phone
                        </label>
                        <input
                          type="tel"
                          className={`form-control ${profileFormik.touched.phone && profileFormik.errors.phone ? 'is-invalid' : ''}`}
                          name="phone"
                          value={profileFormik.values.phone}
                          onChange={profileFormik.handleChange}
                          onBlur={profileFormik.handleBlur}
                        />
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label">Country</label>
                        <input
                          type="text"
                          className="form-control"
                          name="country"
                          value={profileFormik.values.country}
                          onChange={profileFormik.handleChange}
                        />
                      </div>

                      <div className="col-md-12 mb-3">
                        <label className="form-label">
                          <FaMapMarkerAlt className="me-2" />Street Address
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          name="street"
                          value={profileFormik.values.street}
                          onChange={profileFormik.handleChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label">City</label>
                        <input
                          type="text"
                          className="form-control"
                          name="city"
                          value={profileFormik.values.city}
                          onChange={profileFormik.handleChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label">State</label>
                        <input
                          type="text"
                          className="form-control"
                          name="state"
                          value={profileFormik.values.state}
                          onChange={profileFormik.handleChange}
                        />
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label">ZIP Code</label>
                        <input
                          type="text"
                          className="form-control"
                          name="zipCode"
                          value={profileFormik.values.zipCode}
                          onChange={profileFormik.handleChange}
                        />
                      </div>
                    </div>

                    <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                      <button type="button" className="btn btn-secondary" onClick={() => profileFormik.resetForm()}>
                        Reset
                      </button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Updating...' : 'Update Profile'}
                      </button>
                    </div>
                  </form>
                )}

                {activeTab === 'password' && (
                  <form onSubmit={passwordFormik.handleSubmit}>
                    <div className="row">
                      <div className="col-md-12 mb-3">
                        <label className="form-label">
                          <FaLock className="me-2" />Current Password
                        </label>
                        <input
                          type="password"
                          className={`form-control ${passwordFormik.touched.currentPassword && passwordFormik.errors.currentPassword ? 'is-invalid' : ''}`}
                          name="currentPassword"
                          value={passwordFormik.values.currentPassword}
                          onChange={passwordFormik.handleChange}
                          onBlur={passwordFormik.handleBlur}
                        />
                        {passwordFormik.touched.currentPassword && passwordFormik.errors.currentPassword && (
                          <div className="invalid-feedback">{passwordFormik.errors.currentPassword}</div>
                        )}
                      </div>

                      <div className="col-md-12 mb-3">
                        <label className="form-label">
                          <FaLock className="me-2" />New Password
                        </label>
                        <input
                          type="password"
                          className={`form-control ${passwordFormik.touched.newPassword && passwordFormik.errors.newPassword ? 'is-invalid' : ''}`}
                          name="newPassword"
                          value={passwordFormik.values.newPassword}
                          onChange={passwordFormik.handleChange}
                          onBlur={passwordFormik.handleBlur}
                        />
                        {passwordFormik.touched.newPassword && passwordFormik.errors.newPassword && (
                          <div className="invalid-feedback">{passwordFormik.errors.newPassword}</div>
                        )}
                      </div>

                      <div className="col-md-12 mb-4">
                        <label className="form-label">
                          <FaLock className="me-2" />Confirm New Password
                        </label>
                        <input
                          type="password"
                          className={`form-control ${passwordFormik.touched.confirmPassword && passwordFormik.errors.confirmPassword ? 'is-invalid' : ''}`}
                          name="confirmPassword"
                          value={passwordFormik.values.confirmPassword}
                          onChange={passwordFormik.handleChange}
                          onBlur={passwordFormik.handleBlur}
                        />
                        {passwordFormik.touched.confirmPassword && passwordFormik.errors.confirmPassword && (
                          <div className="invalid-feedback">{passwordFormik.errors.confirmPassword}</div>
                        )}
                      </div>
                    </div>

                    <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                      <button type="button" className="btn btn-secondary" onClick={() => passwordFormik.resetForm()}>
                        Reset
                      </button>
                      <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Changing...' : 'Change Password'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
