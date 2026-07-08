import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, LogIn, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { api } from '../api';

const Navbar = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = api.getCurrentUser();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    api.logout();
    navigate('/');
    window.location.reload();
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN') return '/admin';
    if (user.role === 'FACULTY') return '/faculty';
    return '/student';
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🎓</span>
          <span style={styles.logoText}>EduPredict</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <a href="#about" style={styles.link}>About</a>
          <a href="#features" style={styles.link}>Features</a>
          <a href="#how-it-works" style={styles.link}>How it Works</a>
          <Link to="/predict-guest" style={styles.link}>AI Prediction</Link>
          <a href="#success-stories" style={styles.link}>Stories</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </div>

        {/* Action Buttons */}
        <div style={styles.actions}>
          {/* Theme Toggle */}
          <button onClick={toggleTheme} style={styles.iconBtn} title="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {user ? (
            <>
              <button 
                onClick={() => navigate(getDashboardPath())} 
                className="btn btn-primary btn-sm"
                style={{ display: 'flex', gap: '4px', alignItems: 'center' }}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </button>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm" title="Log Out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ ...styles.authLink, color: 'var(--primary)' }}>
                <LogIn size={16} /> Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button style={styles.mobileToggle} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <a href="#about" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#features" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#how-it-works" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>How it Works</a>
          <Link to="/predict-guest" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>AI Prediction</Link>
          <a href="#success-stories" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Stories</a>
          <a href="#contact" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Contact</a>
          {user ? (
            <button 
              onClick={() => { setMobileMenuOpen(false); navigate(getDashboardPath()); }}
              className="btn btn-primary btn-sm"
              style={{ margin: '10px 0', width: '100%' }}
            >
              Dashboard
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              <Link to="/login" style={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMobileMenuOpen(false)}>Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'var(--bg-card)',
    borderBottom: '1px solid var(--border)',
    boxShadow: 'var(--shadow-sm)',
    backdropFilter: 'blur(8px)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0.8rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
  },
  logoIcon: {
    fontSize: '1.8rem',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  navLinks: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  link: {
    textDecoration: 'none',
    color: 'var(--text-muted)',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'var(--transition)',
  },
  authLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-main)',
    cursor: 'pointer',
    padding: '0.4rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition)',
  },
  mobileToggle: {
    display: 'none',
    background: 'transparent',
    border: 'none',
    color: 'var(--text-main)',
    cursor: 'pointer',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem',
    background: 'var(--bg-card)',
    borderBottom: '1px solid var(--border)',
    gap: '0.8rem',
  },
  mobileLink: {
    textDecoration: 'none',
    color: 'var(--text-main)',
    fontWeight: '500',
    padding: '0.5rem 0',
    borderBottom: '1px solid var(--border)',
  },
  // responsive breakpoint styles
  '@media (max-width: 900px)': {
    navLinks: { display: 'none' },
    mobileToggle: { display: 'block' }
  }
};

export default Navbar;
