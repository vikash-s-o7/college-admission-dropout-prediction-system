import React, { useState, useEffect } from 'react';
import { Calendar, User, Video, MapPin, CheckCircle, Clock, Send, ShieldAlert } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';

const Counseling = () => {
  const user = api.getCurrentUser();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [counselor, setCounselor] = useState('Dr. Vivek Sharma');
  const [reason, setReason] = useState('');
  const [mode, setMode] = useState('Online');
  
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const fetchAppointments = async () => {
    try {
      const res = await api.getAppointments();
      // Filter appointments belonging to this student
      const userApps = res.data.filter(a => a.studentId === user.id);
      setAppointments(userApps);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleBookSession = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!date || !time || !reason) {
      setErrorMsg('Please complete all form fields.');
      return;
    }

    try {
      const appData = {
        studentId: user.id,
        counselor,
        date,
        time,
        reason,
        mode
      };
      await api.bookAppointment(appData);
      setSuccessMsg('Counseling session requested successfully! Awaiting counselor approval.');
      setDate('');
      setTime('');
      setReason('');
      
      // Refresh list
      fetchAppointments();
    } catch (err) {
      setErrorMsg('Failed to book counseling appointment.');
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'APPROVED') return <span className="badge badge-safe">APPROVED</span>;
    if (status === 'PENDING') return <span className="badge badge-medium">PENDING</span>;
    return <span className="badge badge-high">COMPLETED</span>;
  };

  const counselorsList = [
    { name: 'Dr. Vivek Sharma', designation: 'Senior Academic Counselor', spec: 'Mental Health & Career Planning' },
    { name: 'Prof. Amit Verma', designation: 'Faculty Counselor', spec: 'Time Management & Exam Backlogs' },
  ];

  return (
    <div className="app-container">
      <Sidebar activeRole="STUDENT" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Book a Counseling Session</h1>
          <p style={{ color: 'var(--text-muted)' }}>Connect with campus counselors online or offline to resolve academic or personal issues.</p>
        </div>

        {successMsg && <div style={styles.successAlert}>{successMsg}</div>}
        {errorMsg && <div style={styles.errorAlert}>{errorMsg}</div>}

        <div style={styles.mainGrid}>
          {/* Booking Form Card */}
          <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
            <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
              Schedule Session
            </h3>

            <form onSubmit={handleBookSession}>
              <div className="form-group">
                <label className="form-label">Select Counselor</label>
                <select className="form-control" value={counselor} onChange={(e) => setCounselor(e.target.value)}>
                  {counselorsList.map((c, idx) => (
                    <option key={idx} value={c.name}>{c.name} ({c.spec})</option>
                  ))}
                </select>
              </div>

              <div className="grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Time Slot</label>
                  <select className="form-control" value={time} onChange={(e) => setTime(e.target.value)} required>
                    <option value="">-- Choose Slot --</option>
                    <option value="10:00 AM">10:00 AM - 10:45 AM</option>
                    <option value="11:30 AM">11:30 AM - 12:15 PM</option>
                    <option value="02:00 PM">02:00 PM - 02:45 PM</option>
                    <option value="03:30 PM">03:30 PM - 04:15 PM</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Meeting Mode</label>
                <select className="form-control" value={mode} onChange={(e) => setMode(e.target.value)}>
                  <option>Online</option>
                  <option>Offline</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Reason for Counseling Session</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  value={reason} 
                  onChange={(e) => setReason(e.target.value)} 
                  placeholder="Describe what you want to address (e.g. stress, study schedule, low attendance support, financial aid directions)..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                <Send size={16} /> Request Appointment
              </button>
            </form>
          </div>

          {/* Available Counselors & Historic Notes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Counselors card */}
            <div className="card" style={{ padding: '1.5rem', textAlign: 'left' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Active Counselors</h3>
              <div style={styles.counselorsColumn}>
                {counselorsList.map((c, idx) => (
                  <div key={idx} style={styles.counselorItem}>
                    <div style={styles.avatar}>
                      <User size={18} />
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.9rem' }}>{c.name}</h4>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.designation}</p>
                      <span style={styles.specBadge}>{c.spec}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Session Notes History */}
            <div className="card" style={{ flex: 1, padding: '1.5rem', textAlign: 'left' }}>
              <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>
                Confidential Recommendations
              </h3>

              {loading ? (
                <p>Loading history...</p>
              ) : appointments.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>No past session history found.</p>
              ) : (
                <div style={styles.historyList}>
                  {appointments.map((app) => (
                    <div key={app.id} style={styles.historyItem}>
                      <div style={styles.histHeader}>
                        <strong>{app.counselor}</strong>
                        {getStatusBadge(app.status)}
                      </div>
                      <div style={styles.histMeta}>
                        <span>Date: {app.date}</span>
                        <span>Mode: {app.mode}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0' }}>
                        <strong>Reason:</strong> {app.reason}
                      </p>
                      {app.notes && (
                        <div style={styles.notesBlock}>
                          <p style={{ fontSize: '0.85rem' }}><strong>Meeting Notes:</strong> {app.notes}</p>
                          {app.recommendations && (
                            <p style={{ fontSize: '0.85rem', marginTop: '0.25rem', color: 'var(--primary)' }}>
                              <strong>Recommendations:</strong> {app.recommendations}
                            </p>
                          )}
                          {app.followUpDate && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                              🔄 Follow-up scheduled: <strong>{app.followUpDate}</strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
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
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '2rem',
  },
  counselorsColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  counselorItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  specBadge: {
    display: 'inline-block',
    fontSize: '0.7rem',
    background: 'var(--border)',
    padding: '0.1rem 0.35rem',
    borderRadius: '4px',
    marginTop: '0.2rem',
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxHeight: '350px',
    overflowY: 'auto',
  },
  historyItem: {
    padding: '0.75rem',
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '6px',
  },
  histHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
  },
  histMeta: {
    display: 'flex',
    gap: '1rem',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    marginTop: '0.2rem',
  },
  notesBlock: {
    background: 'var(--bg-card)',
    padding: '0.5rem 0.75rem',
    borderRadius: '4px',
    border: '1px solid var(--border)',
    marginTop: '0.5rem',
  },
  successAlert: {
    background: 'var(--safe-light)',
    color: 'var(--safe)',
    border: '1px solid var(--safe)',
    borderRadius: '6px',
    padding: '0.75rem',
    marginBottom: '1rem',
    textAlign: 'left',
    fontSize: '0.9rem',
  },
  errorAlert: {
    background: 'var(--high-light)',
    color: 'var(--high)',
    border: '1px solid var(--high)',
    borderRadius: '6px',
    padding: '0.75rem',
    marginBottom: '1rem',
    textAlign: 'left',
    fontSize: '0.9rem',
  }
};

export default Counseling;
