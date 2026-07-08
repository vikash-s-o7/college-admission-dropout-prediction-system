import React, { useState, useEffect } from 'react';
import { Bell, Check, Info, Calendar, AlertTriangle, AlertCircle, FileText } from 'lucide-react';
import { api } from '../api';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = api.getCurrentUser();

  const fetchNotifications = async () => {
    try {
      if (user) {
        const res = await api.getNotifications(user.id);
        setNotifications(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.markNotificationRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'COUNSELING': return <Calendar size={18} style={{ color: 'var(--primary)' }} />;
      case 'RISK': return <AlertTriangle size={18} style={{ color: 'var(--medium)' }} />;
      case 'EXAM': return <FileText size={18} style={{ color: 'var(--secondary)' }} />;
      case 'ATTENDANCE': return <AlertCircle size={18} style={{ color: 'var(--high)' }} />;
      default: return <Info size={18} style={{ color: 'var(--text-muted)' }} />;
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bell size={24} style={{ color: 'var(--primary)' }} />
          <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Notification Alerts</h2>
        </div>
        {unreadCount > 0 && (
          <span style={styles.countBadge}>{unreadCount} New</span>
        )}
      </div>

      {loading ? (
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading alerts...</div>
      ) : notifications.length === 0 ? (
        <div style={styles.emptyState}>
          <p>No notifications at the moment.</p>
        </div>
      ) : (
        <div style={styles.list}>
          {notifications.map((n) => (
            <div key={n.id} style={{
              ...styles.notificationItem,
              backgroundColor: n.read ? 'transparent' : 'var(--primary-light)',
              borderLeft: n.read ? '3px solid transparent' : '3px solid var(--primary)',
            }}>
              <div style={styles.iconContainer}>
                {getIcon(n.type)}
              </div>
              <div style={styles.content}>
                <p style={{ ...styles.messageText, fontWeight: n.read ? '400' : '600' }}>
                  {n.message}
                </p>
                <span style={styles.dateText}>{n.date}</span>
              </div>
              {!n.read && (
                <button 
                  onClick={() => handleMarkRead(n.id)} 
                  style={styles.checkBtn} 
                  title="Mark as Read"
                >
                  <Check size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0.75rem',
  },
  countBadge: {
    background: 'var(--high)',
    color: 'white',
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.2rem 0.5rem',
    borderRadius: '10px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 1rem',
    color: 'var(--text-muted)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  notificationItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    transition: 'var(--transition)',
  },
  iconContainer: {
    padding: '0.4rem',
    background: 'var(--bg-card)',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--border)',
  },
  content: {
    flex: 1,
    textAlign: 'left',
  },
  messageText: {
    fontSize: '0.9rem',
    color: 'var(--text-main)',
    marginBottom: '0.25rem',
  },
  dateText: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
  },
  checkBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--safe)',
    cursor: 'pointer',
    padding: '0.2rem',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition)',
  },
};

export default NotificationCenter;
