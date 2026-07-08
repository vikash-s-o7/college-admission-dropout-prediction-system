import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, Brain, Calendar, MessageSquare, 
  FileText, Bell, Settings, Users, GraduationCap, Database, 
  BarChart3, LogOut, ShieldAlert, Cpu
} from 'lucide-react';
import { api } from '../api';

const Sidebar = ({ activeRole }) => {
  const navigate = useNavigate();
  const user = api.getCurrentUser();

  const handleLogout = () => {
    api.logout();
    navigate('/');
    window.location.reload();
  };

  // Menu lists based on roles
  const menus = {
    STUDENT: [
      { name: 'Dashboard', path: '/student', icon: <LayoutDashboard size={20} /> },
      { name: 'Academics', path: '/student/academics', icon: <BookOpen size={20} /> },
      { name: 'AI Prediction', path: '/student/predict', icon: <Brain size={20} /> },
      { name: 'Counseling', path: '/student/counseling', icon: <Calendar size={20} /> },
      { name: 'Chatbot Support', path: '/student/chatbot', icon: <MessageSquare size={20} /> },
      { name: 'Notifications', path: '/student/notifications', icon: <Bell size={20} /> },
      { name: 'Download Reports', path: '/student/reports', icon: <FileText size={20} /> },
      { name: 'Settings', path: '/student/settings', icon: <Settings size={20} /> },
    ],
    FACULTY: [
      { name: 'Dashboard', path: '/faculty', icon: <LayoutDashboard size={20} /> },
      { name: 'Manage Students', path: '/faculty/students', icon: <GraduationCap size={20} /> },
      { name: 'Counseling Requests', path: '/faculty/counseling', icon: <Calendar size={20} /> },
      { name: 'Notifications', path: '/faculty/notifications', icon: <Bell size={20} /> },
      { name: 'Reports & Export', path: '/faculty/reports', icon: <FileText size={20} /> },
      { name: 'Settings', path: '/faculty/settings', icon: <Settings size={20} /> },
    ],
    ADMIN: [
      { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
      { name: 'Manage Students', path: '/admin/students', icon: <GraduationCap size={20} /> },
      { name: 'Manage Faculty', path: '/admin/faculty', icon: <Users size={20} /> },
      { name: 'Dataset Management', path: '/admin/dataset', icon: <Database size={20} /> },
      { name: 'AI ML Models', path: '/admin/models', icon: <Cpu size={20} /> },
      { name: 'System Analytics', path: '/admin/analytics', icon: <BarChart3 size={20} /> },
      { name: 'Backup & Settings', path: '/admin/settings', icon: <Settings size={20} /> },
    ]
  };

  const activeMenu = menus[activeRole] || [];

  return (
    <aside style={styles.sidebar}>
      {/* Brand Header */}
      <div style={styles.brand}>
        <span style={styles.brandIcon}>🎓</span>
        <div>
          <h2 style={styles.brandTitle}>EduPredict</h2>
          <span style={styles.roleBadge}>{activeRole} PANEL</span>
        </div>
      </div>

      {/* User Mini Info */}
      <div style={styles.userProfile}>
        <div style={styles.avatar}>
          {user?.name?.charAt(0) || 'U'}
        </div>
        <div style={styles.userInfo}>
          <h4 style={styles.userName}>{user?.name || 'User'}</h4>
          <span style={styles.userEmail}>{user?.email || 'user@college.edu'}</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav style={styles.nav}>
        {activeMenu.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path} 
            end
            style={({ isActive }) => ({
              ...styles.navLink,
              backgroundColor: isActive ? 'var(--primary-light)' : 'transparent',
              color: isActive ? 'var(--primary)' : 'var(--text-muted)',
              borderLeft: isActive ? '4px solid var(--primary)' : '4px solid transparent',
            })}
          >
            {item.icon}
            <span style={styles.navText}>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div style={styles.footer}>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '260px',
    background: 'var(--bg-card)',
    borderRight: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  brand: {
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderBottom: '1px solid var(--border)',
  },
  brandIcon: {
    fontSize: '2rem',
  },
  brandTitle: {
    fontSize: '1.2rem',
    fontWeight: '800',
    color: 'var(--primary)',
    margin: 0,
  },
  roleBadge: {
    fontSize: '0.7rem',
    fontWeight: '700',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    padding: '0.1rem 0.4rem',
    borderRadius: '4px',
    letterSpacing: '0.5px',
  },
  userProfile: {
    padding: '1.25rem 1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderBottom: '1px solid var(--border)',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1.1rem',
  },
  userInfo: {
    overflow: 'hidden',
  },
  userName: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--text-main)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    margin: 0,
  },
  userEmail: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    display: 'block',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  nav: {
    flex: 1,
    padding: '1rem 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    overflowY: 'auto',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1.5rem',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'var(--transition)',
  },
  navText: {
    whiteSpace: 'nowrap',
  },
  footer: {
    padding: '1rem 1.5rem',
    borderTop: '1px solid var(--border)',
  },
  logoutBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    background: 'transparent',
    border: 'none',
    color: 'var(--high)',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'var(--transition)',
    textAlign: 'left',
  },
  logoutBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    background: 'transparent',
    border: 'none',
    color: 'var(--high)',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: 'var(--transition)',
    textAlign: 'left',
  }
};

export default Sidebar;
