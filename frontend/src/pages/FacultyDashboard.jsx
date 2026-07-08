import React, { useState, useEffect } from 'react';
import { 
  Users, Search, Filter, ShieldAlert, Award, Calendar, 
  Upload, Sparkles, CheckCircle2, MessageSquare, Trash2, Edit 
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';

const FacultyDashboard = () => {
  const [students, setStudents] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');

  // Selected Student for Modals
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Marks / Attendance Modal State
  const [uploadMode, setUploadMode] = useState(null); // 'marks' or 'attendance' or 'prediction'
  const [attValue, setAttValue] = useState(80);
  const [marksValue, setMarksValue] = useState(70);
  const [semGpaValue, setSemGpaValue] = useState(7.0);

  // Counseling Action Modal
  const [activeApp, setActiveApp] = useState(null);
  const [counselingNotes, setCounselingNotes] = useState('');
  const [counselingRecs, setCounselingRecs] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');

  const [notificationMsg, setNotificationMsg] = useState('');

  const loadData = async () => {
    try {
      const studRes = await api.getStudents();
      setStudents(studRes.data);

      const appRes = await api.getAppointments();
      setAppointments(appRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerNotification = (msg) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(''), 4000);
  };

  const handleAcademicUpdate = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;

    try {
      const updated = { ...selectedStudent };
      if (uploadMode === 'attendance') {
        updated.attendance = attValue;
        triggerNotification(`Attendance updated successfully for ${selectedStudent.name}!`);
      } else if (uploadMode === 'marks') {
        updated.internalMarks = marksValue;
        updated.semGpa = semGpaValue;
        triggerNotification(`Grades & GPA updated successfully for ${selectedStudent.name}!`);
      }
      
      // Auto run prediction after updating variables to keep risk metrics sync'd!
      const predRes = await api.predictDropout(selectedStudent.id, updated);
      
      setUploadMode(null);
      setSelectedStudent(null);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePredict = async (student) => {
    try {
      const res = await api.predictDropout(student.id, student);
      triggerNotification(`AI Risk Evaluation rerun complete for ${student.name}. Risk: ${res.data.riskCategory} (${res.data.riskScore}%)`);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveAppointment = async (appId) => {
    try {
      await api.updateAppointmentStatus(appId, 'APPROVED');
      triggerNotification('Counseling session approved and schedule finalized.');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveNotes = async (e) => {
    e.preventDefault();
    if (!activeApp) return;

    try {
      await api.updateAppointmentStatus(activeApp.id, 'COMPLETED', counselingNotes, counselingRecs, followUpDate);
      triggerNotification(`Counseling records filed for ${activeApp.studentName}.`);
      setActiveApp(null);
      setCounselingNotes('');
      setCounselingRecs('');
      setFollowUpDate('');
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // Filter Logic
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchesDept = !deptFilter || s.department === deptFilter;
    const matchesRisk = !riskFilter || s.riskCategory === riskFilter;
    return matchesSearch && matchesDept && matchesRisk;
  });

  const highRiskCount = students.filter(s => s.riskCategory === 'HIGH_RISK').length;
  const pendingApps = appointments.filter(a => a.status === 'PENDING').length;
  const completedApps = appointments.filter(a => a.status === 'COMPLETED').length;

  const getRiskBadge = (cat) => {
    if (cat === 'SAFE') return <span className="badge badge-safe">SAFE</span>;
    if (cat === 'MEDIUM_RISK') return <span className="badge badge-medium">MED RISK</span>;
    return <span className="badge badge-high">HIGH RISK</span>;
  };

  return (
    <div className="app-container">
      <Sidebar activeRole="FACULTY" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Faculty Advisor Console</h1>
          <p style={{ color: 'var(--text-muted)' }}>Review student dropout risk trends, log classroom updates, and conduct advisor sessions.</p>
        </div>

        {notificationMsg && (
          <div style={styles.toast} className="animate-fade-in">
            <Sparkles size={16} /> {notificationMsg}
          </div>
        )}

        {/* Metric Overview Row */}
        <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>MY STUDENTS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{students.length}</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Total assigned</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Users size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>HIGH RISK TARGETS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0', color: highRiskCount > 0 ? 'var(--high)' : 'var(--text-main)' }}>
                {highRiskCount}
              </h2>
              <span style={{ color: highRiskCount > 0 ? 'var(--high)' : 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>
                {highRiskCount > 0 ? 'Immediate action required' : 'All clear'}
              </span>
            </div>
            <div style={{ ...styles.cardIcon, background: highRiskCount > 0 ? 'var(--high-light)' : 'var(--safe-light)', color: highRiskCount > 0 ? 'var(--high)' : 'var(--safe)' }}>
              <ShieldAlert size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>PENDING DISPATCHES</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{pendingApps}</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Sessions to approve</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--secondary)' }}>
              <Calendar size={24} />
            </div>
          </div>

          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>COMPLETED ADVISINGS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{completedApps}</h2>
              <span style={{ color: 'var(--safe)', fontSize: '0.75rem', fontWeight: '600' }}>Success rate: 88%</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--safe-light)', color: 'var(--safe)' }}>
              <CheckCircle2 size={24} />
            </div>
          </div>
        </div>

        {/* Student Database Search and filtering */}
        <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem', textAlign: 'left' }}>
          <h3 style={{ marginBottom: '1rem' }}>Search & Filter Student Risk Index</h3>
          
          <div style={styles.filterBar}>
            <div style={styles.searchWrapper}>
              <Search size={18} style={styles.searchIcon} />
              <input 
                type="text" 
                className="form-control" 
                style={{ paddingLeft: '2.5rem' }} 
                placeholder="Search by name or roll number..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select className="form-control" style={{ width: '200px' }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              <option value="">-- All Departments --</option>
              <option>Computer Science</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Information Technology</option>
            </select>

            <select className="form-control" style={{ width: '180px' }} value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)}>
              <option value="">-- All Risk Levels --</option>
              <option value="SAFE">Safe Students</option>
              <option value="MEDIUM_RISK">Medium Risk</option>
              <option value="HIGH_RISK">High Risk</option>
            </select>
          </div>

          {/* Student Grid Table */}
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Attendance</th>
                  <th>Internal Average</th>
                  <th>GPA</th>
                  <th>Dropout Risk %</th>
                  <th>Risk Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="9" style={{ textAlign: 'center', padding: '2rem' }}>No student records matches filter criteria.</td>
                  </tr>
                ) : (
                  filteredStudents.map((stud) => (
                    <tr key={stud.id}>
                      <td><strong>{stud.rollNo}</strong></td>
                      <td>{stud.name}</td>
                      <td>{stud.department}</td>
                      <td style={{ fontWeight: stud.attendance < 75 ? '700' : '400', color: stud.attendance < 75 ? 'var(--high)' : 'var(--text-main)' }}>
                        {stud.attendance}%
                      </td>
                      <td>{stud.internalMarks}%</td>
                      <td>{stud.semGpa}</td>
                      <td style={{ fontWeight: '700' }}>{stud.riskScore}%</td>
                      <td>{getRiskBadge(stud.riskCategory)}</td>
                      <td>
                        <div style={styles.actionBtnGroup}>
                          <button 
                            onClick={() => { setSelectedStudent(stud); setAttValue(stud.attendance); setUploadMode('attendance'); }}
                            className="btn btn-secondary btn-sm"
                            title="Update Attendance"
                          >
                            <Upload size={14} /> Att
                          </button>
                          <button 
                            onClick={() => { setSelectedStudent(stud); setMarksValue(stud.internalMarks); setSemGpaValue(stud.semGpa); setUploadMode('marks'); }}
                            className="btn btn-secondary btn-sm"
                            title="Update Grades"
                          >
                            <Upload size={14} /> Grades
                          </button>
                          <button 
                            onClick={() => handlePredict(stud)}
                            className="btn btn-primary btn-sm"
                            title="Rerun AI Evaluation"
                          >
                            <Sparkles size={14} /> Predict
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Counseling Session Management */}
        <div className="card" style={{ padding: '1.5rem', textAlign: 'left' }}>
          <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            Active Counseling Appointment Requests
          </h3>

          <div style={styles.appointmentsGrid}>
            {appointments.filter(a => a.status === 'PENDING' || a.status === 'APPROVED').length === 0 ? (
              <p style={{ color: 'var(--text-muted)', padding: '2rem 0' }}>No active or pending sessions at the moment.</p>
            ) : (
              appointments.filter(a => a.status === 'PENDING' || a.status === 'APPROVED').map((app) => (
                <div key={app.id} style={{ 
                  ...styles.appointmentCardItem,
                  borderLeft: `5px solid ${app.status === 'APPROVED' ? 'var(--safe)' : 'var(--medium)'}`
                }}>
                  <div style={styles.appItemHeader}>
                    <div>
                      <h4 style={{ margin: 0 }}>{app.studentName}</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reason: {app.reason}</span>
                    </div>
                    <span className={`badge ${app.status === 'APPROVED' ? 'badge-safe' : 'badge-medium'}`}>{app.status}</span>
                  </div>

                  <div style={styles.appItemMeta}>
                    <span>📅 Date: <strong>{app.date}</strong></span>
                    <span>⏰ Time: <strong>{app.time}</strong></span>
                    <span>💬 Mode: <strong>{app.mode}</strong></span>
                  </div>

                  <div style={styles.appItemActions}>
                    {app.status === 'PENDING' && (
                      <button onClick={() => handleApproveAppointment(app.id)} className="btn btn-success btn-sm">
                        Approve Schedule
                      </button>
                    )}
                    {app.status === 'APPROVED' && (
                      <button onClick={() => { setActiveApp(app); setFollowUpDate(''); }} className="btn btn-primary btn-sm">
                        Record Session Notes
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Attendance/Marks Upload Overlay Modal */}
        {uploadMode && selectedStudent && (
          <div style={styles.modalOverlay}>
            <div className="card" style={styles.modalCard}>
              <h3 style={{ marginBottom: '1rem' }}>
                {uploadMode === 'attendance' ? `Update Class Attendance` : `Upload Course Grades`}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Updating variables for student: <strong>{selectedStudent.name}</strong> ({selectedStudent.rollNo})
              </p>

              <form onSubmit={handleAcademicUpdate}>
                {uploadMode === 'attendance' ? (
                  <div className="form-group">
                    <label className="form-label">Active Attendance Percentage (%)</label>
                    <input 
                      type="number" min="0" max="100" className="form-control"
                      value={attValue} onChange={(e) => setAttValue(Number(e.target.value))}
                      required 
                    />
                  </div>
                ) : (
                  <>
                    <div className="form-group">
                      <label className="form-label">Internal Exam Score Average (%)</label>
                      <input 
                        type="number" min="0" max="100" className="form-control"
                        value={marksValue} onChange={(e) => setMarksValue(Number(e.target.value))}
                        required 
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Semester SGPA / CGPA</label>
                      <input 
                        type="number" min="0" max="10" step="0.01" className="form-control"
                        value={semGpaValue} onChange={(e) => setSemGpaValue(Number(e.target.value))}
                        required 
                      />
                    </div>
                  </>
                )}

                <div style={styles.modalBtns}>
                  <button type="button" onClick={() => { setUploadMode(null); setSelectedStudent(null); }} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Record Counseling Notes Modal */}
        {activeApp && (
          <div style={styles.modalOverlay}>
            <div className="card" style={styles.modalCard}>
              <h3 style={{ marginBottom: '1rem' }}>Complete Counseling Consultation</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Recording official session notes for student: <strong>{activeApp.studentName}</strong>
              </p>

              <form onSubmit={handleSaveNotes}>
                <div className="form-group">
                  <label className="form-label">Counseling Session Summary / Observations</label>
                  <textarea 
                    className="form-control" rows="3" required
                    value={counselingNotes} onChange={(e) => setCounselingNotes(e.target.value)}
                    placeholder="Briefly state issues discussed (financial distress, academic blockages, exam stress)..."
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Remedial Recommendations & Actions</label>
                  <textarea 
                    className="form-control" rows="2" required
                    value={counselingRecs} onChange={(e) => setCounselingRecs(e.target.value)}
                    placeholder="Recommendations (e.g. scholarship application support, peer mentoring, reduced class load)..."
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Follow Up Appointment Date (Optional)</label>
                  <input 
                    type="date" className="form-control"
                    value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)}
                  />
                </div>

                <div style={styles.modalBtns}>
                  <button type="button" onClick={() => setActiveApp(null)} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Submit Session Details
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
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
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 1000,
  },
  cardIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBar: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    flex: 1,
    minWidth: '250px',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
  },
  actionBtnGroup: {
    display: 'flex',
    gap: '0.35rem',
  },
  appointmentsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1rem',
  },
  appointmentCardItem: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  appItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appItemMeta: {
    display: 'flex',
    gap: '2rem',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  appItemActions: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'flex-end',
    borderTop: '1px solid var(--border)',
    paddingTop: '0.75rem',
    marginTop: '0.25rem',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(15, 23, 42, 0.45)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalCard: {
    width: '100%',
    maxWidth: '500px',
    padding: '2rem',
    boxShadow: 'var(--shadow-lg)',
  },
  modalBtns: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
    marginTop: '1.5rem',
  }
};

export default FacultyDashboard;
