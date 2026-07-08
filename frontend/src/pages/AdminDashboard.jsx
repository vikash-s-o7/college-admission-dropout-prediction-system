import React, { useState, useEffect } from 'react';
import { 
  Users, ShieldAlert, CheckCircle2, Building, BookOpen, 
  Settings, Database, BarChart3, Clock, Sparkles 
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';

const AdminDashboard = () => {
  const [counts, setCounts] = useState({ students: 0, faculty: 0, highRisk: 0, completedSessions: 0 });
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studRes = await api.getStudents();
        const facRes = await api.getFaculty();
        const appRes = await api.getAppointments();

        const sList = studRes.data;
        const fList = facRes.data;
        const aList = appRes.data;

        setCounts({
          students: sList.length,
          faculty: fList.length,
          highRisk: sList.filter(s => s.riskCategory === 'HIGH_RISK').length,
          completedSessions: aList.filter(a => a.status === 'COMPLETED').length
        });

        // Set Audit Logs
        const defaultLogs = [
          { time: '08:32 AM', type: 'PREDICT', detail: 'AI batch prediction executed for 15 CSE students.' },
          { time: 'Yesterday', type: 'USER', detail: 'New student Rohan Gupta registered (Roll No: CS202305).' },
          { time: 'Yesterday', type: 'COUNSEL', detail: 'Dr. Vivek Sharma completed counseling session a1.' },
          { time: '2 days ago', type: 'DATASET', detail: 'Dataset CSV cleaned and model accuracy recalculated.' },
          { time: '3 days ago', type: 'SYSTEM', detail: 'MySQL Database backup successful.' },
        ];
        setLogs(defaultLogs);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const departmentData = [
    { name: 'Computer Science', students: 12, risk: 2 },
    { name: 'Electronics', students: 8, risk: 3 },
    { name: 'Mechanical', students: 5, risk: 1 },
    { name: 'Information Tech', students: 9, risk: 2 },
  ];

  const pieData = [
    { name: 'Safe Students', value: counts.students - counts.highRisk - 2, color: 'var(--safe)' },
    { name: 'Medium Risk', value: 2, color: 'var(--medium)' },
    { name: 'High Risk', value: counts.highRisk, color: 'var(--high)' },
  ];

  if (loading) {
    return <div style={styles.loading}>Loading system details...</div>;
  }

  return (
    <div className="app-container">
      <Sidebar activeRole="ADMIN" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Administration Control Center</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage student and faculty listings, audit dataset predictions, and view campus health analytics.</p>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>TOTAL STUDENTS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{counts.students}</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Active registrations</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Users size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>ACTIVE FACULTY</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{counts.faculty}</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Advisors & Counselors</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--secondary)' }}>
              <Users size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>HIGH RISK DETECTED</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0', color: counts.highRisk > 0 ? 'var(--high)' : 'var(--text-main)' }}>
                {counts.highRisk}
              </h2>
              <span style={{ color: counts.highRisk > 0 ? 'var(--high)' : 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>
                {counts.highRisk > 0 ? 'Urgent attention needed' : 'Zero critical cases'}
              </span>
            </div>
            <div style={{ ...styles.cardIcon, background: counts.highRisk > 0 ? 'var(--high-light)' : 'var(--safe-light)', color: counts.highRisk > 0 ? 'var(--high)' : 'var(--safe)' }}>
              <ShieldAlert size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>COMPLETED ADVISINGS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{counts.completedSessions}</h2>
              <span style={{ color: 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>Scholarship referrals filed</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--safe-light)', color: 'var(--safe)' }}>
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>

        {/* Mid Section: Analytics charts */}
        <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
          {/* Dept Chart */}
          <div className="card" style={{ gridColumn: 'span 2', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '1rem' }}>Department-wise Student & Risk Distribution</h3>
            <div style={{ height: '240px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                  <Bar dataKey="students" fill="var(--primary)" name="Total Students" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="risk" fill="var(--high)" name="At-Risk Students" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="card" style={{ gridColumn: 'span 1', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '1rem' }}>Risk Levels Ratio</h3>
            <div style={{ height: '200px', position: 'relative' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={pieData} 
                    cx="50%" cy="50%" 
                    innerRadius={60} outerRadius={85} 
                    paddingAngle={4} dataKey="value"
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={styles.legend}>
              <div style={styles.legendItem}><span style={{ ...styles.dot, bg: 'var(--safe)' }}></span>Safe</div>
              <div style={styles.legendItem}><span style={{ ...styles.dot, bg: 'var(--medium)' }}></span>Medium</div>
              <div style={styles.legendItem}><span style={{ ...styles.dot, bg: 'var(--high)' }}></span>High Risk</div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Audit Logger */}
        <div className="card" style={{ padding: '1.5rem', textAlign: 'left' }}>
          <div style={styles.loggerHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={20} style={{ color: 'var(--primary)' }} />
              <h3>System Activity & Audit Logs</h3>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real-time updates</span>
          </div>

          <div style={styles.logList}>
            {logs.map((log, idx) => (
              <div key={idx} style={styles.logItem}>
                <span style={styles.logTime}>{log.time}</span>
                <span style={{ 
                  ...styles.logBadge,
                  background: log.type === 'PREDICT' ? 'var(--primary-light)' : log.type === 'COUNSEL' ? 'var(--safe-light)' : 'var(--border)',
                  color: log.type === 'PREDICT' ? 'var(--primary)' : log.type === 'COUNSEL' ? 'var(--safe)' : 'var(--text-muted)'
                }}>{log.type}</span>
                <p style={styles.logText}>{log.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  loading: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    color: 'var(--text-muted)'
  },
  header: {
    textAlign: 'left',
    marginBottom: '2rem',
  },
  cardIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  legend: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '0.5rem',
    fontSize: '0.8rem',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  loggerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0.75rem',
    marginBottom: '1rem',
  },
  logList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  logItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.5rem 0',
    borderBottom: '1px dashed var(--border)',
  },
  logTime: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    width: '80px',
  },
  logBadge: {
    fontSize: '0.7rem',
    fontWeight: '700',
    padding: '0.15rem 0.4rem',
    borderRadius: '4px',
    width: '75px',
    textAlign: 'center',
  },
  logText: {
    fontSize: '0.88rem',
    color: 'var(--text-main)',
    margin: 0,
  }
};

export default AdminDashboard;
