import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, Clock, AlertCircle, FileSpreadsheet, Award } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';

const Academic = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = api.getCurrentUser();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.getStudents();
        const currentStudent = res.data.find(s => s.email.toLowerCase() === user.email.toLowerCase());
        setStudent(currentStudent);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return <div style={styles.loading}>Loading academic records...</div>;
  }

  const s = student || {
    attendance: 88,
    internalMarks: 78,
    semGpa: 8.1,
    assignmentScore: 85,
    backlogs: 0,
    semester: '6th'
  };

  const subjectRecords = [
    { code: 'CS301', name: 'Computer Networks', attendance: 82, internal: 24, semExam: 68, gpa: 8.0, status: 'Clear' },
    { code: 'CS302', name: 'Design & Analysis of Algorithms', attendance: 78, internal: 21, semExam: 58, gpa: 7.0, status: 'Clear' },
    { code: 'CS303', name: 'Software Engineering', attendance: 95, internal: 28, semExam: 82, gpa: 9.0, status: 'Clear' },
    { code: 'CS304', name: 'Database Management Systems', attendance: 90, internal: 26, semExam: 74, gpa: 8.5, status: 'Clear' },
    { code: 'CS305', name: 'Web Technology Lab', attendance: 92, internal: 29, semExam: 88, gpa: 9.5, status: 'Clear' },
  ];

  const assignmentsList = [
    { id: 1, title: 'Network Socket Programming Lab', subject: 'Computer Networks', dueDate: '2026-07-12', status: 'Pending', score: '-' },
    { id: 2, title: 'RDBMS SQL Queries Assignment', subject: 'Database Management Systems', dueDate: '2026-07-04', status: 'Completed', score: '9/10' },
    { id: 3, title: 'Dynamic Programming Practice Sheet', subject: 'Design & Analysis of Algorithms', dueDate: '2026-06-28', status: 'Completed', score: '8/10' },
  ];

  const certificates = [
    { id: 1, name: 'Google Cloud Practitioner Core', authority: 'Google Cloud', date: 'March 2026', link: '#' },
    { id: 2, name: 'Data Structures & Algorithms in Java', authority: 'NPTEL', date: 'October 2025', link: '#' },
  ];

  return (
    <div className="app-container">
      <Sidebar activeRole="STUDENT" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Academic Records</h1>
          <p style={{ color: 'var(--text-muted)' }}>Detailed breakdown of marks, attendance, assignments, and certificates.</p>
        </div>

        {/* Academic Overview Header Cards */}
        <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>CUMULATIVE GPA</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{s.semGpa}</h2>
              <span style={{ color: 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>First Class with Distinction</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--safe-light)', color: 'var(--safe)' }}>
              <Award size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>TOTAL BACKLOGS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0', color: s.backlogs > 0 ? 'var(--high)' : 'var(--text-main)' }}>
                {s.backlogs || 0}
              </h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Active backlogs</span>
            </div>
            <div style={{ ...styles.cardIcon, background: s.backlogs > 0 ? 'var(--high-light)' : 'var(--primary-light)', color: s.backlogs > 0 ? 'var(--high)' : 'var(--primary)' }}>
              <AlertCircle size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>CLASS AVERAGE</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>7.4 CGPA</h2>
              <span style={{ color: 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>+0.7 Above Avg</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--secondary)' }}>
              <FileSpreadsheet size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>ACTIVE SEMESTER</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{s.semester} Sem</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Regulation 2023</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <BookOpen size={24} />
            </div>
          </div>
        </div>

        {/* Detailed Subjects & Marks Table */}
        <div className="card" style={{ marginBottom: '2rem', textAlign: 'left' }}>
          <h3>Semester Subjects & Marks Breakdown</h3>
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Name</th>
                  <th>Attendance</th>
                  <th>Internal Marks (Avg / 30)</th>
                  <th>Semester Exam Marks (Avg / 100)</th>
                  <th>Grade Point</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {subjectRecords.map((sub, idx) => (
                  <tr key={idx}>
                    <td><strong>{sub.code}</strong></td>
                    <td>{sub.name}</td>
                    <td style={{ color: sub.attendance < 75 ? 'var(--high)' : 'var(--text-main)', fontWeight: sub.attendance < 75 ? '700' : '400' }}>
                      {sub.attendance}%
                    </td>
                    <td>{sub.internal}</td>
                    <td>{sub.semExam}</td>
                    <td><strong>{sub.gpa}</strong></td>
                    <td>
                      <span className="badge badge-safe">{sub.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assignments Tracker & Certificates List */}
        <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
          {/* Assignments */}
          <div className="card" style={{ textAlign: 'left' }}>
            <h3>Assignments Monitor</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {assignmentsList.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <strong>{a.title}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{a.subject}</div>
                      </td>
                      <td>{a.dueDate}</td>
                      <td>
                        <span className={`badge ${a.status === 'Completed' ? 'badge-safe' : 'badge-medium'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td><strong>{a.score}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Certificates */}
          <div className="card" style={{ textAlign: 'left' }}>
            <h3>Co-curricular Certificates</h3>
            <div style={styles.certList}>
              {certificates.map((c) => (
                <div key={c.id} style={styles.certItem}>
                  <div style={styles.certIcon}>
                    <Award size={24} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{c.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Issued by {c.authority} | {c.date}</p>
                  </div>
                  <a href={c.link} className="btn btn-secondary btn-sm">
                    View Cert
                  </a>
                </div>
              ))}
            </div>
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
  certList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1rem',
  },
  certItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
  },
  certIcon: {
    width: '44px',
    height: '44px',
    background: 'var(--primary-light)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export default Academic;
