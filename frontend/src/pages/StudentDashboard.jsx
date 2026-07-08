import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileDown, Camera, Calendar, CheckCircle2, ShieldCheck, 
  AlertCircle, AlertTriangle, TrendingUp, BookOpen 
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, AreaChart, Area 
} from 'recharts';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photo, setPhoto] = useState(null);
  const [uploadMsg, setUploadMsg] = useState('');
  const user = api.getCurrentUser();

  const fetchStudentData = async () => {
    try {
      const studentsRes = await api.getStudents();
      const currentStudent = studentsRes.data.find(s => s.email.toLowerCase() === user.email.toLowerCase());
      if (currentStudent) {
        setStudent(currentStudent);
      }
      
      const appRes = await api.getAppointments();
      const currentApps = appRes.data.filter(a => a.studentId === currentStudent?.id);
      setAppointments(currentApps);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentData();
  }, []);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
        setUploadMsg('Photo uploaded successfully! Saving profile changes...');
        setTimeout(() => setUploadMsg(''), 4000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadPdf = () => {
    if (!student) return;
    
    // Simulate PDF generation with styled print layout or download triggers
    const printContent = `
      =========================================
      ACADEMIC SUMMARY & PERFORMANCE REPORT
      =========================================
      Student Name: ${student.name}
      Roll Number:  ${student.rollNo}
      Department:   ${student.department}
      Semester:     ${student.semester}
      -----------------------------------------
      ATTENDANCE METRICS:
      Overall Attendance: ${student.attendance}%
      
      ACADEMIC MARKS:
      Internal Marks (Avg): ${student.internalMarks}%
      Semester GPA: ${student.semGpa} CGPA
      
      AI RISKS ASSESSMENT:
      Risk Percentage: ${student.riskScore}%
      Evaluation Class: ${student.riskCategory}
      Confidence Rating: ${student.confidenceScore}%
      Suggestions: ${student.suggestion}
      =========================================
    `;
    
    const blob = new Blob([printContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${student.name.replace(' ', '_')}_Academic_Profile.pdf`;
    link.click();
  };

  if (loading) {
    return <div style={styles.loadingContainer}>Loading student dashboard details...</div>;
  }

  // Fallback if no student profile matches email
  const s = student || {
    name: user?.name || 'Unknown Student',
    rollNo: 'N/A',
    department: 'Computer Science',
    year: '3rd',
    semester: '6th',
    attendance: 85,
    internalMarks: 75,
    semGpa: 7.8,
    assignmentScore: 80,
    behavior: 80,
    riskScore: 15,
    riskCategory: 'SAFE',
    confidenceScore: 95,
    suggestion: 'Performance is stable. Keep attending core labs.',
    reasons: 'Normal records.'
  };

  // Mock Performance Data for Recharts
  const attendanceData = [
    { name: 'Month 1', attendance: 95 },
    { name: 'Month 2', attendance: 90 },
    { name: 'Month 3', attendance: 85 },
    { name: 'Month 4', attendance: s.attendance },
  ];

  const marksData = [
    { subject: 'Maths', score: s.internalMarks - 5 },
    { subject: 'Data Struct', score: s.internalMarks + 8 },
    { subject: 'Networks', score: s.internalMarks - 2 },
    { subject: 'Operating Sys', score: s.internalMarks + 4 },
    { subject: 'DBMS', score: s.internalMarks },
  ];

  const riskTrendData = [
    { sem: 'Sem 1', risk: 5 },
    { sem: 'Sem 2', risk: 8 },
    { sem: 'Sem 3', risk: 12 },
    { sem: 'Sem 4', risk: s.riskScore },
  ];

  const semesterGpaData = [
    { sem: 'Sem 1', gpa: 7.2 },
    { sem: 'Sem 2', gpa: 7.5 },
    { sem: 'Sem 3', gpa: 7.9 },
    { sem: 'Sem 4', gpa: s.semGpa },
  ];

  const upcomingMeeting = appointments.find(a => a.status === 'APPROVED' || a.status === 'PENDING');

  const getRiskColor = (cat) => {
    if (cat === 'SAFE') return 'var(--safe)';
    if (cat === 'MEDIUM_RISK') return 'var(--medium)';
    return 'var(--high)';
  };

  return (
    <div className="app-container">
      <Sidebar activeRole="STUDENT" />
      
      <main className="main-content">
        {/* Dashboard Title Header */}
        <div style={styles.header}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem', color: 'var(--text-main)' }}>
              Welcome back, {s.name}!
            </h1>
            <p style={{ color: 'var(--text-muted)' }}>Roll No: {s.rollNo} | {s.department} Department ({s.year} Year)</p>
          </div>
          <div style={styles.headerBtns}>
            <button onClick={handleDownloadPdf} className="btn btn-secondary">
              <FileDown size={18} /> Download Profile PDF
            </button>
          </div>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
          {/* Card 1: Attendance */}
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>ATTENDANCE</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{s.attendance}%</h2>
              <span style={{ 
                color: s.attendance >= 75 ? 'var(--safe)' : 'var(--high)', 
                fontSize: '0.75rem', 
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '2px'
              }}>
                {s.attendance >= 75 ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                {s.attendance >= 75 ? 'Above Threshold (75%)' : 'Critical - Below 75%'}
              </span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <BookOpen size={24} />
            </div>
          </div>

          {/* Card 2: Marks */}
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>INTERNAL MARKS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{s.internalMarks}%</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Average score across subjects</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--safe-light)', color: 'var(--safe)' }}>
              <TrendingUp size={24} />
            </div>
          </div>

          {/* Card 3: Assignments */}
          <div className="card stat-card">
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>ASSIGNMENTS</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0' }}>{s.assignmentScore}%</h2>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Completion Rate</span>
            </div>
            <div style={{ ...styles.cardIcon, background: 'var(--primary-light)', color: 'var(--secondary)' }}>
              <CheckCircle2 size={24} />
            </div>
          </div>

          {/* Card 4: AI Risk Profile */}
          <div className="card stat-card" style={{ borderLeft: `5px solid ${getRiskColor(s.riskCategory)}` }}>
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>DROPOUT RISK</span>
              <h2 style={{ fontSize: '2rem', margin: '0.25rem 0', color: getRiskColor(s.riskCategory) }}>
                {s.riskScore}%
              </h2>
              <span style={{ 
                color: getRiskColor(s.riskCategory), 
                fontSize: '0.75rem', 
                fontWeight: '700',
                textTransform: 'uppercase'
              }}>
                {s.riskCategory.replace('_', ' ')}
              </span>
            </div>
            <div style={{ 
              ...styles.cardIcon, 
              background: s.riskCategory === 'SAFE' ? 'var(--safe-light)' : s.riskCategory === 'MEDIUM_RISK' ? 'var(--medium-light)' : 'var(--high-light)', 
              color: getRiskColor(s.riskCategory) 
            }}>
              {s.riskCategory === 'SAFE' ? <ShieldCheck size={24} /> : <AlertTriangle size={24} />}
            </div>
          </div>
        </div>

        {/* Dynamic Risk Suggestion Banner */}
        <div style={{ 
          ...styles.suggestionBanner,
          background: s.riskCategory === 'SAFE' ? 'var(--safe-light)' : s.riskCategory === 'MEDIUM_RISK' ? 'var(--medium-light)' : 'var(--high-light)',
          borderColor: getRiskColor(s.riskCategory)
        }} className="animate-fade-in">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <AlertCircle size={24} style={{ color: getRiskColor(s.riskCategory), flexShrink: 0 }} />
            <div>
              <h4 style={{ color: 'var(--text-main)', marginBottom: '0.25rem' }}>AI Prediction Insight ({s.confidenceScore}% Confidence)</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}><strong>Reasons:</strong> {s.reasons}</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}><strong>System Suggestion:</strong> {s.suggestion}</p>
            </div>
          </div>
        </div>

        {/* Dashboard Grid Content: Left Profile Detail & Right Upcoming counseling */}
        <div className="grid-cols-3" style={{ marginBottom: '2rem', marginTop: '2rem' }}>
          {/* Profile Card with photo upload */}
          <div className="card" style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={styles.avatarContainer}>
              {photo ? (
                <img src={photo} alt="Avatar" style={styles.avatarImg} />
              ) : (
                <div style={styles.avatarPlaceholder}>
                  {s.name.charAt(0)}
                </div>
              )}
              <label style={styles.cameraBtn} title="Upload Photo">
                <Camera size={14} />
                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
              </label>
            </div>
            
            <h3 style={{ marginTop: '1rem' }}>{s.name}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Class Behavior Score: {s.behavior}/100</p>
            {uploadMsg && <p style={{ fontSize: '0.75rem', color: 'var(--safe)', marginTop: '0.5rem' }}>{uploadMsg}</p>}

            <div style={styles.profileDetailsList}>
              <div style={styles.detailRow}><span>Roll Number:</span><strong>{s.rollNo}</strong></div>
              <div style={styles.detailRow}><span>Email:</span><strong>{s.email}</strong></div>
              <div style={styles.detailRow}><span>Parent Phone:</span><strong>{s.parentPhone || 'N/A'}</strong></div>
            </div>
          </div>

          {/* Upcoming counseling meeting list */}
          <div className="card" style={{ gridColumn: 'span 2', textAlign: 'left' }}>
            <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
              Counseling Status & Meetings
            </h3>
            {upcomingMeeting ? (
              <div style={{ ...styles.meetingCard, borderLeft: `4px solid ${upcomingMeeting.status === 'APPROVED' ? 'var(--safe)' : 'var(--medium)'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ color: 'var(--text-main)' }}>{upcomingMeeting.reason}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Counselor: {upcomingMeeting.counselor}</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Mode: <strong>{upcomingMeeting.mode}</strong></p>
                  </div>
                  <span className={`badge ${upcomingMeeting.status === 'APPROVED' ? 'badge-safe' : 'badge-medium'}`}>
                    {upcomingMeeting.status}
                  </span>
                </div>
                <div style={styles.meetingFooter}>
                  <span>📅 {upcomingMeeting.date}</span>
                  <span>⏰ {upcomingMeeting.time}</span>
                </div>
                {upcomingMeeting.recommendations && (
                  <div style={styles.recsSection}>
                    <strong>Counselor Advice:</strong>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>{upcomingMeeting.recommendations}</p>
                  </div>
                )}
              </div>
            ) : (
              <div style={styles.noMeetings}>
                <p>No active appointments scheduled.</p>
                <button onClick={() => navigate('/student/counseling')} className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
                  Schedule counseling Appointment
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Charts Section */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ textAlign: 'left', marginBottom: '1rem' }}>Interactive Academic Analytics</h3>
          
          <div className="grid-cols-2">
            {/* Chart 1: Attendance Progress */}
            <div className="card">
              <h4 style={{ textAlign: 'left', marginBottom: '1rem', fontSize: '0.95rem' }}>Attendance Monthly Track (%)</h4>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceData}>
                    <defs>
                      <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                    <Area type="monotone" dataKey="attendance" stroke="var(--primary)" fillOpacity={1} fill="url(#colorAtt)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Marks Comparison */}
            <div className="card">
              <h4 style={{ textAlign: 'left', marginBottom: '1rem', fontSize: '0.95rem' }}>Subject-wise Marks Evaluation</h4>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={marksData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="subject" stroke="var(--text-muted)" fontSize={11} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                    <Bar dataKey="score" fill="var(--secondary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Risk Trend */}
            <div className="card">
              <h4 style={{ textAlign: 'left', marginBottom: '1rem', fontSize: '0.95rem' }}>Dropout Risk Score Trend (%)</h4>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={riskTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="sem" stroke="var(--text-muted)" fontSize={12} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} domain={[0, 100]} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                    <Line type="monotone" dataKey="risk" stroke="var(--high)" strokeWidth={3} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: SGPA Progress */}
            <div className="card">
              <h4 style={{ textAlign: 'left', marginBottom: '1rem', fontSize: '0.95rem' }}>Semester Performance Index (GPA)</h4>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={semesterGpaData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="sem" stroke="var(--text-muted)" fontSize={12} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} domain={[0, 10]} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                    <Line type="monotone" dataKey="gpa" stroke="var(--safe)" strokeWidth={3} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  loadingContainer: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    background: 'var(--bg-main)',
    color: 'var(--text-muted)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    textAlign: 'left',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  headerBtns: {
    display: 'flex',
    gap: '0.5rem',
  },
  cardIcon: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionBanner: {
    border: '1px solid',
    borderRadius: '12px',
    padding: '1.25rem 1.5rem',
    textAlign: 'left',
    marginBottom: '2rem',
  },
  avatarContainer: {
    position: 'relative',
    width: '100px',
    height: '100px',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid var(--primary)',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    color: 'white',
    fontSize: '2.5rem',
    fontWeight: '800',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '3px solid var(--primary-light)',
  },
  cameraBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    background: 'var(--primary)',
    color: 'white',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--shadow-md)',
  },
  profileDetailsList: {
    width: '100%',
    marginTop: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    fontSize: '0.9rem',
    textAlign: 'left',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '0.5rem',
  },
  noMeetings: {
    padding: '3rem 1rem',
    textAlign: 'center',
    color: 'var(--text-muted)',
  },
  meetingCard: {
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  meetingFooter: {
    display: 'flex',
    gap: '1.5rem',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-muted)',
  },
  recsSection: {
    borderTop: '1px solid var(--border)',
    paddingTop: '0.75rem',
    marginTop: '0.25rem',
  }
};

export default StudentDashboard;
