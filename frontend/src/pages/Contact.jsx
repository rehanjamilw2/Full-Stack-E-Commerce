import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FaEnvelope, FaUser, FaPhone, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { contactService } from '../services/contactService';
import { toast } from 'react-toastify';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string()
      .required('Name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name cannot exceed 50 characters'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    phone: Yup.string(),
    subject: Yup.string()
      .required('Subject is required')
      .min(3, 'Subject must be at least 3 characters')
      .max(100, 'Subject cannot exceed 100 characters'),
    message: Yup.string()
      .required('Message is required')
      .min(10, 'Message must be at least 10 characters')
      .max(2000, 'Message cannot exceed 2000 characters'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await contactService.submitMessage(values);
        setSubmitted(true);
        toast.success('Message sent successfully! We will get back to you soon.');
        formik.resetForm();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to send message');
      }
    },
  });

  return (
    <div className="bg-light py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Contact Us</h1>
          <p className="lead text-muted">
            Have a question? We'd love to hear from you. Send us a message!
          </p>
        </div>

        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="mb-4">Send Us a Message</h4>

                {submitted ? (
                  <div className="text-center py-5">
                    <FaCheckCircle className="text-success mb-3" style={{ fontSize: '60px' }} />
                    <h3 className="fw-bold mb-3">Message Sent!</h3>
                    <p className="text-muted mb-4">
                      Thank you for contacting us. We will get back to you within 24-48 hours.
                    </p>
                    <button
                      className="btn btn-primary"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={formik.handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          <FaUser className="me-2" />Full Name *
                        </label>
                        <input
                          type="text"
                          className={`form-control ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`}
                          name="name"
                          value={formik.values.name}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="John Doe"
                        />
                        {formik.touched.name && formik.errors.name && (
                          <div className="invalid-feedback">{formik.errors.name}</div>
                        )}
                      </div>

                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          <FaEnvelope className="me-2" />Email Address *
                        </label>
                        <input
                          type="email"
                          className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                          name="email"
                          value={formik.values.email}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="john@example.com"
                        />
                        {formik.touched.email && formik.errors.email && (
                          <div className="invalid-feedback">{formik.errors.email}</div>
                        )}
                      </div>

                      <div className="col-md-12 mb-3">
                        <label className="form-label">
                          <FaPhone className="me-2" />Phone Number (Optional)
                        </label>
                        <input
                          type="tel"
                          className="form-control"
                          name="phone"
                          value={formik.values.phone}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>

                      <div className="col-md-12 mb-3">
                        <label className="form-label">Subject *</label>
                        <input
                          type="text"
                          className={`form-control ${formik.touched.subject && formik.errors.subject ? 'is-invalid' : ''}`}
                          name="subject"
                          value={formik.values.subject}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          placeholder="How can we help you?"
                        />
                        {formik.touched.subject && formik.errors.subject && (
                          <div className="invalid-feedback">{formik.errors.subject}</div>
                        )}
                      </div>

                      <div className="col-md-12 mb-4">
                        <label className="form-label">Message *</label>
                        <textarea
                          className={`form-control ${formik.touched.message && formik.errors.message ? 'is-invalid' : ''}`}
                          name="message"
                          value={formik.values.message}
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          rows="6"
                          placeholder="Write your message here..."
                        />
                        <div className="form-text">
                          {formik.values.message.length}/2000 characters
                        </div>
                        {formik.touched.message && formik.errors.message && (
                          <div className="invalid-feedback">{formik.errors.message}</div>
                        )}
                      </div>

                      <div className="col-md-12">
                        <button type="submit" className="btn btn-primary btn-lg">
                          <FaPaperPlane className="me-2" />
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h4 className="mb-4">Contact Information</h4>

                <div className="d-flex align-items-start mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                    <FaEnvelope className="text-primary fs-4" />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email Us</h6>
                    <p className="text-muted mb-0">support@eshop.com</p>
                    <p className="text-muted mb-0">info@eshop.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                    <FaPhone className="text-primary fs-4" />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Call Us</h6>
                    <p className="text-muted mb-0">+1 (555) 123-4567</p>
                    <p className="text-muted mb-0">Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>

                <div className="d-flex align-items-start">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                    <FaEnvelope className="text-primary fs-4" />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Visit Us</h6>
                    <p className="text-muted mb-0">123 Shopping Street</p>
                    <p className="text-muted mb-0">City, Country 12345</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="mb-3">Business Hours</h5>
                <ul className="list-unstyled mb-0">
                  <li className="d-flex justify-content-between py-2 border-bottom">
                    <span>Monday - Friday</span>
                    <span className="fw-bold">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="d-flex justify-content-between py-2 border-bottom">
                    <span>Saturday</span>
                    <span className="fw-bold">10:00 AM - 4:00 PM</span>
                  </li>
                  <li className="d-flex justify-content-between py-2">
                    <span>Sunday</span>
                    <span className="text-danger">Closed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
