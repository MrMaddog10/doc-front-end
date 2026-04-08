import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('documents'); // 'documents' or 'employees'
  const [documents, setDocuments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Add Employee Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    position: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'documents') {
        const res = await api.get('/employees/documents');
        setDocuments(res.data.data);
      } else {
        const res = await api.get('/employees');
        setEmployees(res.data.data);
      }
    } catch (err) {
      setError('Failed to fetch data. Please ensure you are logged in as admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.isAdmin) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [navigate, activeTab]);

  const handleVerify = async (id, status) => {
    try {
      await api.patch(`/employees/documents/${id}/verify`, { status });
      setDocuments(docs => docs.map(doc => doc._id === id ? { ...doc, status } : doc));
      setSuccess(`Document ${status} successfully! ✅`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Verification failed');
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/employees', newEmployee);
      setSuccess('Employee added and welcome email sent! ✅');
      setShowAddModal(false);
      setNewEmployee({ firstName: '', lastName: '', email: '', department: '', position: '' });
      fetchData();
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  if (loading && documents.length === 0 && employees.length === 0) {
    return <div className="admin-loader">Loading Dashboard...</div>;
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Control Center</h1>
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Document Requests
          </button>
          <button 
            className={`tab-btn ${activeTab === 'employees' ? 'active' : ''}`}
            onClick={() => setActiveTab('employees')}
          >
            Manage Employees
          </button>
        </div>
      </div>

      {error && <div className="error-alert" onClick={() => setError('')}>{error}</div>}
      {success && <div className="success-alert" onClick={() => setSuccess('')}>{success}</div>}

      {activeTab === 'documents' ? (
        <div className="admin-content">
          <div className="table-container shadow-card">
            <h2>Verification Queue</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Employee Name</th>
                  <th>Email</th>
                  <th>Document Type</th>
                  <th>Document Number</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>
                      No pending documents.
                    </td>
                  </tr>
                ) : (
                  documents.map((doc) => (
                    <tr key={doc._id}>
                      <td>
                        {doc.employeeId ? (
                          `${doc.employeeId.firstName || ''} ${doc.employeeId.lastName || ''}`.trim() || doc.employeeId.name
                        ) : (
                          <em className="text-muted">Unknown User</em>
                        )}
                      </td>
                      <td>{doc.employeeId?.email || 'N/A'}</td>
                      <td><span className="doc-type-badge">{doc.type}</span></td>
                      <td><code>{doc.documentNumber || 'N/A'}</code></td>
                      <td><span className={`status-badge ${doc.status}`}>{doc.status.toUpperCase()}</span></td>
                      <td className="actions-cell">
                        <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="view-link">View File</a>
                        {doc.status === 'pending' && (
                          <div className="btn-group">
                            <button onClick={() => handleVerify(doc._id, 'verified')} className="verify-btn-small">Verify</button>
                            <button onClick={() => handleVerify(doc._id, 'rejected')} className="reject-btn-small">Reject</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="admin-content">
          <div className="table-container shadow-card">
            <div className="card-header">
              <h2>Active Employees</h2>
              <button className="add-emp-btn" onClick={() => setShowAddModal(true)}>+ Onboard Employee</button>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Docs Uploaded</th>
                  <th>Status</th>
                  <th>Verification Code</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td>{emp.firstName} {emp.lastName}</td>
                    <td>{emp.email}</td>
                    <td><span className="doc-count">{emp.docCount || 0} File(s)</span></td>
                    <td>
                      <span className={`status-badge ${emp.docCount > 0 ? 'verified' : 'pending'}`}>
                        {emp.docCount > 0 ? 'UPLOADED' : 'PENDING'}
                      </span>
                    </td>
                    <td>
                      <div className="code-container">
                        <code>{emp.verificationCode}</code>
                        <button 
                          className="copy-btn-mini"
                          onClick={() => {
                            navigator.clipboard.writeText(emp.verificationCode);
                            setSuccess('Code copied! 📋');
                            setTimeout(() => setSuccess(''), 2000);
                          }}
                        >
                          Copy
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Onboard New Employee</h3>
            <p>They will automatically receive their verification code via email.</p>
            <form onSubmit={handleAddEmployee}>
              <div className="form-grid">
                <input 
                  type="text" 
                  placeholder="First Name" 
                  required
                  value={newEmployee.firstName}
                  onChange={(e) => setNewEmployee({...newEmployee, firstName: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  required
                  value={newEmployee.lastName}
                  onChange={(e) => setNewEmployee({...newEmployee, lastName: e.target.value})}
                />
              </div>
              <input 
                type="email" 
                placeholder="Work Email" 
                required
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
              />
              <div className="form-grid">
                <input 
                  type="text" 
                  placeholder="Department" 
                  value={newEmployee.department}
                  onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Position" 
                  value={newEmployee.position}
                  onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="close-btn" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="confirm-btn">Send Invitation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
