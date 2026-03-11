import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaEye, FaReply, FaTrash, FaCheck, FaArchive, FaSearch } from 'react-icons/fa';
import { contactService } from '../../services/contactService';
import LoadingSpinner from '../../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { useFormik } from 'formik';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchMessages();
    fetchStats();
  }, [currentPage, filterStatus]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 10,
        status: filterStatus,
        search: searchTerm || undefined,
      };
      const data = await contactService.getAllMessages(params);
      setMessages(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await contactService.getContactStats();
      setStats(data.data);
    } catch (error) {
      console.error('Failed to load stats');
    }
  };

  const handleViewMessage = async (id) => {
    try {
      const data = await contactService.getMessageById(id);
      setSelectedMessage(data.data);
    } catch (error) {
      toast.error('Failed to load message');
    }
  };

  const handleReply = async () => {
    if (!selectedMessage || !formik.values.adminReply) return;

    try {
      await contactService.replyToMessage(selectedMessage._id, {
        adminReply: formik.values.adminReply,
      });
      toast.success('Reply sent successfully');
      setShowReplyModal(false);
      fetchMessages();
      fetchStats();
    } catch (error) {
      toast.error('Failed to send reply');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await contactService.updateMessageStatus(id, status);
      toast.success('Status updated');
      fetchMessages();
      fetchStats();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await contactService.deleteMessage(id);
        toast.success('Message deleted');
        fetchMessages();
        fetchStats();
      } catch (error) {
        toast.error('Failed to delete message');
      }
    }
  };

  const formik = useFormik({
    initialValues: {
      adminReply: '',
    },
    onSubmit: handleReply,
  });

  const getStatusBadge = (status) => {
    const badges = {
      new: 'bg-danger',
      read: 'bg-info',
      replied: 'bg-success',
      archived: 'bg-secondary',
    };
    return <span className={`badge ${badges[status]}`}>{status.toUpperCase()}</span>;
  };

  return (
    <div>
      <h4 className="mb-4">Contact Messages</h4>

      {/* Stats Cards */}
      {stats && (
        <div className="row g-4 mb-4">
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h3 className="fw-bold text-danger">{stats.newMessages}</h3>
                <p className="text-muted mb-0">New Messages</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h3 className="fw-bold text-info">{stats.readMessages}</h3>
                <p className="text-muted mb-0">Read</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h3 className="fw-bold text-success">{stats.repliedMessages}</h3>
                <p className="text-muted mb-0">Replied</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <h3 className="fw-bold text-secondary">{stats.archivedMessages}</h3>
                <p className="text-muted mb-0">Archived</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name, email, or subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && fetchMessages()}
                />
                <button className="btn btn-primary" onClick={fetchMessages}>
                  <FaSearch />
                </button>
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">All Status</option>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Messages List */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="card shadow-sm">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4">Sender</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((msg) => (
                      <tr key={msg._id} className={msg.status === 'new' ? 'table-primary' : ''}>
                        <td className="ps-4">
                          <div>
                            <div className="fw-bold">{msg.name}</div>
                            <small className="text-muted">{msg.email}</small>
                          </div>
                        </td>
                        <td>
                          <div>{msg.subject}</div>
                          <small className="text-muted">
                            {msg.message.substring(0, 50)}...
                          </small>
                        </td>
                        <td>{getStatusBadge(msg.status)}</td>
                        <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-info"
                              onClick={() => handleViewMessage(msg._id)}
                              title="View"
                            >
                              <FaEye />
                            </button>
                            <button
                              className="btn btn-sm btn-outline-success"
                              onClick={() => {
                                handleViewMessage(msg._id);
                                setShowReplyModal(true);
                              }}
                              title="Reply"
                            >
                              <FaReply />
                            </button>
                            {msg.status !== 'archived' && (
                              <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => handleStatusUpdate(msg._id, 'archived')}
                                title="Archive"
                              >
                                <FaArchive />
                              </button>
                            )}
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(msg._id)}
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-4">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li
                    key={i + 1}
                    className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                  >
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                      {i + 1}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}

      {/* View Message Modal */}
      {selectedMessage && (
        <div
          className={`modal fade ${selectedMessage ? 'show' : ''}`}
          style={{ display: selectedMessage ? 'block' : 'none' }}
          tabIndex="-1"
          onClick={() => setSelectedMessage(null)}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h5 className="modal-title">Message Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedMessage(null)}
                />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <strong>From:</strong> {selectedMessage.name} ({selectedMessage.email})
                </div>
                {selectedMessage.phone && (
                  <div className="mb-3">
                    <strong>Phone:</strong> {selectedMessage.phone}
                  </div>
                )}
                <div className="mb-3">
                  <strong>Subject:</strong> {selectedMessage.subject}
                </div>
                <div className="mb-3">
                  <strong>Date:</strong> {new Date(selectedMessage.createdAt).toLocaleString()}
                </div>
                <hr />
                <div className="mb-3">
                  <strong>Message:</strong>
                  <p className="mt-2">{selectedMessage.message}</p>
                </div>
                {selectedMessage.adminReply && (
                  <>
                    <hr />
                    <div className="bg-light p-3 rounded">
                      <strong>Your Reply:</strong>
                      <p className="mt-2">{selectedMessage.adminReply}</p>
                      <small className="text-muted">
                        Replied on {new Date(selectedMessage.repliedAt).toLocaleString()}
                      </small>
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedMessage(null)}
                >
                  Close
                </button>
                <button
                  className="btn btn-success"
                  onClick={() => {
                    setShowReplyModal(true);
                  }}
                >
                  <FaReply className="me-2" /> Reply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {showReplyModal && selectedMessage && (
        <div
          className={`modal fade ${showReplyModal ? 'show' : ''}`}
          style={{ display: showReplyModal ? 'block' : 'none' }}
          tabIndex="-1"
          onClick={() => setShowReplyModal(false)}
        >
          <div className="modal-dialog">
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h5 className="modal-title">Reply to Message</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowReplyModal(false)}
                />
              </div>
              <form onSubmit={formik.handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">To:</label>
                    <input
                      type="text"
                      className="form-control"
                      value={`${selectedMessage.name} <${selectedMessage.email}>`}
                      disabled
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Your Reply:</label>
                    <textarea
                      className="form-control"
                      name="adminReply"
                      value={formik.values.adminReply}
                      onChange={formik.handleChange}
                      rows="5"
                      placeholder="Write your reply here..."
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowReplyModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success">
                    Send Reply
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
