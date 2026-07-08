import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Save, AlertCircle } from 'lucide-react';
import { api } from '../api';
import Navbar from '../components/Navbar';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentId: '', rollNo: '', name: '', department: 'Computer Science',
    year: '1st', semester: '1st', section: 'A', gender: 'Male', dob: '',
    email: '', phone: '', password: '', confirmPassword: '',
    parentName: '', parentPhone: '', address: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    setLoading(true);
    try {
      await api.register(formData);
      // Auto login or redirect to login
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={styles.container}>
        <div className="card animate-fade-in" style={styles.regCard}>
          <div style={styles.header}>
            <div style={styles.iconCircle}>
              <UserPlus size={28} style={{ color: 'var(--primary)' }} />
            </div>
            <h2 style={{ fontSize: '1.6rem', marginTop: '0.5rem' }}>Student Registration</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Create your student academic account</p>
          </div>

          {error && (
            <div style={styles.errorAlert}>
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister}>
            <h3 style={styles.sectionHeader}>Academic Details</h3>
            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Student ID</label>
                <input type="text" name="studentId" className="form-control" value={formData.studentId} onChange={handleChange} required placeholder="e.g. STU1001" />
              </div>
              <div className="form-group">
                <label className="form-label">Roll Number</label>
                <input type="text" name="rollNo" className="form-control" value={formData.rollNo} onChange={handleChange} required placeholder="e.g. CS202305" />
              </div>
            </div>

            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="e.g. Rohan Gupta" />
              </div>
              <div className="form-group">
                <label className="form-label">Department</label>
                <select name="department" className="form-control" value={formData.department} onChange={handleChange}>
                  <option>Computer Science</option>
                  <option>Electronics</option>
                  <option>Mechanical</option>
                  <option>Information Technology</option>
                  <option>Civil Engineering</option>
                </select>
              </div>
            </div>

            <div style={styles.gridThree}>
              <div className="form-group">
                <label className="form-label">Year</label>
                <select name="year" className="form-control" value={formData.year} onChange={handleChange}>
                  <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Semester</label>
                <select name="semester" className="form-control" value={formData.semester} onChange={handleChange}>
                  <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                  <option>5th</option><option>6th</option><option>7th</option><option>8th</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Section</label>
                <input type="text" name="section" className="form-control" value={formData.section} onChange={handleChange} required maxLength="2" placeholder="A" />
              </div>
            </div>

            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select name="gender" className="form-control" value={formData.gender} onChange={handleChange}>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" name="dob" className="form-control" value={formData.dob} onChange={handleChange} required />
              </div>
            </div>

            <h3 style={styles.sectionHeader}>Contact & Account Details</h3>
            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required placeholder="student@college.edu" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required placeholder="+91 98765 43210" />
              </div>
            </div>

            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Password</label>
                <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required placeholder="Min 6 characters" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} required placeholder="Retype password" />
              </div>
            </div>

            <h3 style={styles.sectionHeader}>Parent Information & Address</h3>
            <div className="grid-cols-2">
              <div className="form-group">
                <label className="form-label">Parent / Guardian Name</label>
                <input type="text" name="parentName" className="form-control" value={formData.parentName} onChange={handleChange} required placeholder="Father/Mother name" />
              </div>
              <div className="form-group">
                <label className="form-label">Parent Phone Number</label>
                <input type="tel" name="parentPhone" className="form-control" value={formData.parentPhone} onChange={handleChange} required placeholder="+91 98765 00011" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Residential Address</label>
              <textarea name="address" rows="2" className="form-control" value={formData.address} onChange={handleChange} required placeholder="Full postal address..."></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading}>
              <Save size={18} /> {loading ? 'Registering...' : 'Create Student Account'}
            </button>
          </form>

          <div style={styles.footerLink}>
            Already have an account? <Link to="/login" style={{ fontWeight: '600', color: 'var(--primary)' }}>Login Here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 1.5rem',
    background: 'radial-gradient(circle at 90% 10%, var(--primary-light) 0%, var(--bg-main) 60%)',
  },
  regCard: {
    width: '100%',
    maxWidth: '650px',
    padding: '2.5rem 2rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2.5rem',
  },
  iconCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
  },
  sectionHeader: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--primary)',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0.25rem',
    marginBottom: '1rem',
    marginTop: '1.5rem',
    textAlign: 'left',
  },
  gridThree: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 80px',
    gap: '1.5rem',
  },
  submitBtn: {
    width: '100%',
    padding: '0.85rem',
    marginTop: '1.5rem',
  },
  errorAlert: {
    background: 'var(--high-light)',
    color: 'var(--high)',
    border: '1px solid var(--high)',
    borderRadius: '6px',
    padding: '0.75rem',
    fontSize: '0.85rem',
    marginBottom: '1.5rem',
    textAlign: 'left',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  footerLink: {
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
  }
};

export default Register;
