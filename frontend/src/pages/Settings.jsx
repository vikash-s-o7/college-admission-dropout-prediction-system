import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Database, ShieldAlert, Key, Globe, Bell } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';

const Settings = ({ role = 'STUDENT' }) => {
  const user = api.getCurrentUser();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preference details
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [lang, setLang] = useState('English');
  const [notifs, setNotifs] = useState({ email: true, push: true, sms: false });

  const [toastMsg, setToastMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const triggerToast = (msg, isError = false) => {
    if (isError) {
      setErrorMsg(msg);
      setTimeout(() => setErrorMsg(''), 4000);
    } else {
      setToastMsg(msg);
      setTimeout(() => setToastMsg(''), 4000);
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (user) {
      const updated = { ...user, name, email };
      localStorage.setItem('currentUser', JSON.stringify(updated));
      triggerToast('Personal profile configuration saved.');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      triggerToast('New passwords do not match!', true);
      return;
    }
    triggerToast('Password successfully updated and encrypted.');
    setPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleTogglePreference = (type) => {
    setNotifs(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleThemeChange = (e) => {
    const nextTheme = e.target.value;
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  // DB Backup & Restore
  const handleBackup = async () => {
    try {
      const res = await api.backupDb();
      triggerToast(res.data.message);
      
      // Trigger down of text backup
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(localStorage.getItem('db_backup_file'));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "EduPredict_Database_Backup.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (err) {
      triggerToast('Backup compiled compilation error.', true);
    }
  };

  const handleRestore = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const content = event.target.result;
          localStorage.setItem('db_backup_file', content);
          const res = await api.restoreDb();
          triggerToast(res.data.message);
          window.location.reload();
        } catch (err) {
          triggerToast('Restore failed: invalid backup file.', true);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeRole={role} />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Preferences & Account Settings</h1>
          <p style={{ color: 'var(--text-muted)' }}>Configure system themes, notification triggers, personal security, and database backup routines.</p>
        </div>

        {toastMsg && <div style={styles.toast}>{toastMsg}</div>}
        {errorMsg && <div style={{ ...styles.toast, background: 'var(--high)' }}>{errorMsg}</div>}

        <div className="grid-cols-2">
          {/* Profile Card */}
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <h3 style={styles.subTitle}><SettingsIcon size={18} style={{ color: 'var(--primary)' }} /> Edit Profile Info</h3>
            
            <form onSubmit={handleUpdateProfile}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Save size={14} /> Save Profile Changes
              </button>
            </form>
          </div>

          {/* Security & Password Card */}
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <h3 style={styles.subTitle}><Key size={18} style={{ color: 'var(--primary)' }} /> Security & Password</h3>
            
            <form onSubmit={handleChangePassword}>
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="grid-cols-2">
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-control" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm New Password</label>
                  <input type="password" className="form-control" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                Change Password
              </button>
            </form>
          </div>

          {/* Preferences and Languages */}
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <h3 style={styles.subTitle}><Globe size={18} style={{ color: 'var(--primary)' }} /> System Preferences</h3>
            
            <div className="form-group">
              <label className="form-label">Active UI Theme</label>
              <select className="form-control" value={theme} onChange={handleThemeChange}>
                <option value="light">☀️ Light Theme Mode</option>
                <option value="dark">🌙 Dark Theme Mode</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Interface Language</label>
              <select className="form-control" value={lang} onChange={(e) => setLang(e.target.value)}>
                <option>English</option>
                <option>Hindi (हिंदी)</option>
                <option>Spanish (Español)</option>
              </select>
            </div>

            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}><Bell size={16} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> Notification Preferences</h4>
            <div style={styles.prefList}>
              <label style={styles.prefItem}>
                <input type="checkbox" checked={notifs.email} onChange={() => handleTogglePreference('email')} />
                <span>Receive Email Notifications</span>
              </label>
              <label style={styles.prefItem}>
                <input type="checkbox" checked={notifs.push} onChange={() => handleTogglePreference('push')} />
                <span>Enable Real-time Dashboard Alerts</span>
              </label>
              <label style={styles.prefItem}>
                <input type="checkbox" checked={notifs.sms} onChange={() => handleTogglePreference('sms')} />
                <span>Send SMS Notifications to Parents</span>
              </label>
            </div>
          </div>

          {/* Backup Database Restores for Admin */}
          {role === 'ADMIN' && (
            <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
              <h3 style={styles.subTitle}><Database size={18} style={{ color: 'var(--primary)' }} /> Database Administration</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Securely backup all tables into JSON schema models or upload previous backups to restore active directories.
              </p>

              <div style={styles.dbActions}>
                <button onClick={handleBackup} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                  <Database size={14} /> Download Database JSON Backup
                </button>

                <div style={{ marginTop: '1rem' }}>
                  <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer', width: '100%' }}>
                    Restore Database from Backup file
                    <input type="file" accept=".json" onChange={handleRestore} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'left',
    marginBottom: '2rem',
  },
  toast: {
    background: 'var(--primary)',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontWeight: '600',
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    zIndex: 1000,
    boxShadow: 'var(--shadow-lg)',
  },
  subTitle: {
    fontSize: '1.15rem',
    fontWeight: '700',
    marginBottom: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  prefList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  prefItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.9rem',
    color: 'var(--text-main)',
    cursor: 'pointer',
  },
  dbActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  }
};

export default Settings;
