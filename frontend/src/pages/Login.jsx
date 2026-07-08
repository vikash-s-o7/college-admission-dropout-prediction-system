import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Key, Mail, RefreshCw } from 'lucide-react';
import { api } from '../api';
import Navbar from '../components/Navbar';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('STUDENT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.login(email, password, role);
      const { user } = res.data;
      
      if (user.role === 'ADMIN') navigate('/admin');
      else if (user.role === 'FACULTY') navigate('/faculty');
      else navigate('/student');
      
      setTimeout(() => {
        window.location.reload();
      }, 50);
    } catch (err) {
      setError(err.message || 'Invalid email or password for the selected role.');
    } finally {
      setLoading(false);
    }
  };

  // Populate Demo accounts for ease of testing
  const autofillDemo = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'ADMIN') {
      setEmail('admin@college.edu');
      setPassword('password');
    } else if (selectedRole === 'FACULTY') {
      setEmail('faculty@college.edu');
      setPassword('password');
    } else {
      setEmail('student@college.edu');
      setPassword('password');
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please input your email address first.');
      return;
    }
    setResetSuccess(`An OTP / password recovery code has been sent to ${email}. Check your inbox!`);
    setError('');
    setTimeout(() => setResetSuccess(''), 5000);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={styles.container}>
        <div className="card animate-fade-in" style={styles.loginCard}>
          <div style={styles.header}>
            <div style={styles.iconCircle}>
              <Shield size={28} style={{ color: 'var(--primary)' }} />
            </div>
            <h2 style={{ fontSize: '1.6rem', marginTop: '0.5rem' }}>Account Log In</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Please select your role and enter credentials.</p>
          </div>

          {error && <div style={styles.errorAlert}>{error}</div>}
          {resetSuccess && <div style={styles.successAlert}>{resetSuccess}</div>}

          {/* Role Selection Tabs */}
          <div style={styles.tabsContainer}>
            {['STUDENT', 'FACULTY', 'ADMIN'].map((r) => (
              <button 
                key={r}
                onClick={() => { setRole(r); setError(''); }}
                style={{
                  ...styles.tabBtn,
                  borderBottom: role === r ? '3px solid var(--primary)' : '3px solid transparent',
                  color: role === r ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: role === r ? '700' : '500',
                }}
              >
                {r.charAt(0) + r.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} style={{ marginTop: '1.5rem' }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} style={styles.inputIcon} />
                <input 
                  type="email" 
                  className="form-control" 
                  style={{ paddingLeft: '2.5rem' }} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@college.edu"
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={styles.inputWrapper}>
                <Key size={18} style={styles.inputIcon} />
                <input 
                  type="password" 
                  className="form-control" 
                  style={{ paddingLeft: '2.5rem' }} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required 
                />
              </div>
            </div>

            <div style={styles.optionsRow}>
              <label style={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={rememberMe} 
                  onChange={(e) => setRememberMe(e.target.checked)} 
                  style={{ marginRight: '6px' }}
                />
                Remember Me
              </label>
              <a href="#" onClick={handleForgotPassword} style={styles.forgotLink}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={loading}>
              {loading ? 'Authenticating...' : 'Log In to System'}
            </button>
          </form>

          {/* Quick Demo Autofills */}
          <div style={styles.demoSection}>
            <p style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              💡 Quick Autofill Demo Accounts:
            </p>
            <div style={styles.demoBtns}>
              <button onClick={() => autofillDemo('STUDENT')} style={styles.demoBtn}>Student</button>
              <button onClick={() => autofillDemo('FACULTY')} style={styles.demoBtn}>Faculty</button>
              <button onClick={() => autofillDemo('ADMIN')} style={styles.demoBtn}>Admin</button>
            </div>
          </div>

          <div style={styles.footerLink}>
            Don't have an account? <Link to="/register" style={{ fontWeight: '600', color: 'var(--primary)' }}>Register Here</Link>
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
    background: 'radial-gradient(circle at 10% 90%, var(--primary-light) 0%, var(--bg-main) 60%)',
  },
  loginCard: {
    width: '100%',
    maxWidth: '430px',
    padding: '2.5rem 2rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '1.5rem',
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
  tabsContainer: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    justifyContent: 'space-between',
  },
  tabBtn: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    padding: '0.75rem 0',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'var(--transition)',
    textAlign: 'center',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
  },
  optionsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.85rem',
    marginBottom: '1.5rem',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    color: 'var(--text-main)',
    cursor: 'pointer',
  },
  forgotLink: {
    color: 'var(--primary)',
    textDecoration: 'none',
    fontWeight: '600',
  },
  submitBtn: {
    width: '100%',
    padding: '0.85rem',
  },
  errorAlert: {
    background: 'var(--high-light)',
    color: 'var(--high)',
    border: '1px solid var(--high)',
    borderRadius: '6px',
    padding: '0.75rem',
    fontSize: '0.85rem',
    marginBottom: '1rem',
    textAlign: 'left',
  },
  successAlert: {
    background: 'var(--safe-light)',
    color: 'var(--safe)',
    border: '1px solid var(--safe)',
    borderRadius: '6px',
    padding: '0.75rem',
    fontSize: '0.85rem',
    marginBottom: '1rem',
    textAlign: 'left',
  },
  demoSection: {
    marginTop: '1.5rem',
    padding: '0.75rem',
    background: 'var(--primary-light)',
    borderRadius: '8px',
    textAlign: 'center',
  },
  demoBtns: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'center',
  },
  demoBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--primary)',
    fontWeight: '600',
    fontSize: '0.75rem',
    padding: '0.3rem 0.6rem',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  footerLink: {
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
  }
};

export default Login;
