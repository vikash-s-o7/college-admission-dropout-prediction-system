import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  User as UserIcon, BookOpen, GraduationCap, Calendar, MessageSquare, 
  Bell, FileText, Settings, Award, AlertTriangle, ShieldAlert, CheckCircle, 
  Upload, Trash2, Video, Database, Plus, RefreshCw, BarChart2, Briefcase, 
  LogOut, Phone, MapPin, DollarSign, Heart, HelpCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { api } from './api';

// --- PROTECTED ROUTE GUARD ---
const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = api.getCurrentUser();
  if (!user.token) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
};

// --- RESPONSIVE SIDEBAR COMPONENT ---
const Sidebar = ({ activeTab, setActiveTab }) => {
  const user = api.getCurrentUser();
  const location = useLocation();

  const handleLogout = () => {
    api.logout();
    window.location.href = '#/login';
  };

  const getMenuItems = () => {
    if (user.role === 'STUDENT') {
      return [
        { id: 'prediction', label: 'AI Predictor Risk', icon: <ShieldAlert size={18} /> },
        { id: 'profile', label: 'Academic Profile', icon: <UserIcon size={18} /> },
        { id: 'documents', label: 'Document Center', icon: <Upload size={18} /> },
        { id: 'counseling', label: 'Book Counseling', icon: <Calendar size={18} /> },
        { id: 'scholarships', label: 'Govt Scholarships', icon: <Award size={18} /> },
        { id: 'chatbot', label: 'AI Chat Assistant', icon: <MessageSquare size={18} /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> }
      ];
    } else if (user.role === 'COUNSELOR') {
      return [
        { id: 'students', label: 'Student Portals', icon: <GraduationCap size={18} /> },
        { id: 'appointments', label: 'Counseling Sessions', icon: <Calendar size={18} /> }
      ];
    } else if (user.role === 'ADMIN') {
      return [
        { id: 'analytics', label: 'Analytics Panel', icon: <BarChart2 size={18} /> },
        { id: 'colleges', label: 'Manage Colleges', icon: <Briefcase size={18} /> },
        { id: 'courses', label: 'Manage Courses', icon: <BookOpen size={18} /> },
        { id: 'scholarships', label: 'Manage Scholarships', icon: <Award size={18} /> },
        { id: 'model', label: 'AI Model Controller', icon: <Database size={18} /> }
      ];
    }
    return [];
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <GraduationCap size={28} />
        <h3>Career Continuum</h3>
      </div>
      <ul className="sidebar-menu">
        {getMenuItems().map(item => (
          <li 
            key={item.id} 
            className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            {item.label}
          </li>
        ))}
      </ul>
      <div className="sidebar-footer">
        <div className="user-badge">
          <span className="user-badge-name">{user.name || 'User Account'}</span>
          <span className="user-badge-role">{user.role || 'Guest'}</span>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start', color: '#dc2626' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

// --- LOGIN PAGE ---
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.login(email, password, role);
      window.location.href = '#/';
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid login details. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillQuickCredentials = (roleType) => {
    setRole(roleType);
    if (roleType === 'STUDENT') {
      setEmail('student@college.edu');
      setPassword('password');
    } else if (roleType === 'COUNSELOR') {
      setEmail('faculty@college.edu');
      setPassword('password');
    } else if (roleType === 'ADMIN') {
      setEmail('admin@college.edu');
      setPassword('password');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <GraduationCap size={44} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem auto' }} />
          <h2>Welcome Back</h2>
          <p>Login to your counselor, student, or admin portal</p>
        </div>

        {error && <div className="alert alert-warning" style={{ padding: '0.65rem 1rem' }}><AlertTriangle size={18} /> {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Portal Role</label>
            <select className="form-control" value={role} onChange={e => setRole(e.target.value)}>
              <option value="STUDENT">Student Portal</option>
              <option value="COUNSELOR">Counselor Portal</option>
              <option value="ADMIN">Admin / Institution Portal</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Email ID</label>
            <input 
              type="email" 
              required 
              className="form-control" 
              placeholder="e.g. name@college.edu" 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              required 
              className="form-control" 
              placeholder="••••••••" 
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Logging in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Register here</Link>
        </div>

        <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Demo Fast-Login Accounts</p>
          <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center' }}>
            <button onClick={() => fillQuickCredentials('STUDENT')} className="btn btn-secondary btn-sm">Student</button>
            <button onClick={() => fillQuickCredentials('COUNSELOR')} className="btn btn-secondary btn-sm">Counselor</button>
            <button onClick={() => fillQuickCredentials('ADMIN')} className="btn btn-secondary btn-sm">Admin</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- REGISTER PAGE ---
const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.register(name, email, password);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try using another email.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <CheckCircle size={56} style={{ color: 'var(--success-color)', margin: '0 auto 1.5rem auto' }} />
          <h2>Registration Successful</h2>
          <p style={{ margin: '1rem 0 2rem 0' }}>Your student profile ledger has been initialized. You can now log in and complete your academic details.</p>
          <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <GraduationCap size={44} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem auto' }} />
          <h2>Student Registration</h2>
          <p>Create a student account to evaluate dropout risks and match scholarships</p>
        </div>

        {error && <div className="alert alert-warning" style={{ padding: '0.65rem 1rem' }}><AlertTriangle size={18} /> {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              placeholder="e.g. Rohan Gupta" 
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email ID</label>
            <input 
              type="email" 
              required 
              className="form-control" 
              placeholder="e.g. student@college.edu" 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              required 
              className="form-control" 
              placeholder="Min 6 characters" 
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Creating Account...' : 'Register Account'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Login here</Link>
        </div>
      </div>
    </div>
  );
};

// --- GAUGE COMPONENT ---
const PredictionGauge = ({ score, category, confidence }) => {
  const getCategoryColor = () => {
    if (category === 'LOW_RISK') return 'var(--success-color)';
    if (category === 'MEDIUM_RISK') return 'var(--warning-color)';
    return 'var(--danger-color)';
  };

  const getCategoryText = () => {
    if (category === 'LOW_RISK') return 'Low Discontinuance Risk';
    if (category === 'MEDIUM_RISK') return 'Medium Discontinuance Risk';
    return 'High Discontinuance Risk';
  };

  return (
    <div className="gauge-container">
      <div className="gauge-ring" style={{
        background: `conic-gradient(
          var(--success-color) 0% 30%, 
          var(--warning-color) 30% 70%, 
          var(--danger-color) 70% 100%
        )`
      }}>
        <div className="gauge-inner">
          <span className="gauge-score">{score}%</span>
          <span className="gauge-label">Risk Probability</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
        <span className="badge" style={{ 
          backgroundColor: getCategoryColor() + '1A', 
          color: getCategoryColor(), 
          borderColor: getCategoryColor(),
          border: '1.5px solid',
          padding: '0.45rem 1.25rem',
          fontSize: '0.85rem'
        }}>
          {getCategoryText()}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Model Confidence: <strong>{confidence}%</strong>
        </span>
      </div>
    </div>
  );
};

// --- CHATBOT WIDGET ---
const ChatbotWidget = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I am your AI Career Assistant. Ask me anything about course options, college cutoffs, fee ranges, hostel facilities, required certificates, or scholarship eligibility!", sender: 'bot' }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || sending) return;

    const userText = inputMsg;
    setMessages(prev => [...prev, { text: userText, sender: 'user' }]);
    setInputMsg('');
    setSending(true);

    try {
      const data = await api.sendChatMessage(userText);
      setMessages(prev => [...prev, { text: data.reply, sender: 'bot' }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: "I'm sorry, I am currently facing network connection issues. Please try asking again shortly.", sender: 'bot' }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <MessageSquare size={22} />
        <div>
          <h4 style={{ color: '#ffffff', margin: 0, fontSize: '1rem' }}>AI Career & Admission Assistant</h4>
          <span style={{ fontSize: '0.75rem', opacity: 0.85 }}>Online | Powered by NLP Matcher</span>
        </div>
      </div>
      <div className="chatbot-messages">
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-message ${m.sender === 'bot' ? 'bot' : 'user'}`}>
            {m.text}
          </div>
        ))}
        {sending && <div className="chat-message bot" style={{ opacity: 0.6 }}>AI Assistant is typing...</div>}
        <div ref={scrollRef} />
      </div>
      <form onSubmit={handleSendMessage} className="chatbot-input-area">
        <input 
          type="text" 
          value={inputMsg}
          onChange={e => setInputMsg(e.target.value)}
          placeholder="Ask a question (e.g. Which scholarships can I apply for?)"
          disabled={sending}
        />
        <button type="submit" className="btn btn-primary" disabled={sending} style={{ padding: '0.65rem 1.25rem' }}>
          Send
        </button>
      </form>
    </div>
  );
};

// ==========================================
// --- STUDENT PORTAL ---
// ==========================================
const StudentPortal = ({ activeTab }) => {
  const [profile, setProfile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [scholarships, setScholarships] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Forms states
  const [age, setAge] = useState(18);
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [areaType, setAreaType] = useState('Urban');
  const [mark10th, setMark10th] = useState(70);
  const [mark12th, setMark12th] = useState(70);
  const [attendance, setAttendance] = useState(85);
  const [arrearHistory, setArrearHistory] = useState('No');
  const [parentEducation, setParentEducation] = useState('School');
  const [parentOccupation, setParentOccupation] = useState('Agriculture');
  const [familyIncome, setFamilyIncome] = useState(150000);
  const [studyHours, setStudyHours] = useState(4);
  const [studyInterest, setStudyInterest] = useState('Medium');
  const [financialProblems, setFinancialProblems] = useState('No');
  const [earlyMarriageRisk, setEarlyMarriageRisk] = useState('No');
  const [familySupport, setFamilySupport] = useState('Yes');
  const [workingStudent, setWorkingStudent] = useState('No');
  const [healthIssues, setHealthIssues] = useState('No');
  const [internetAccess, setInternetAccess] = useState('Yes');
  const [interestedCourse, setInterestedCourse] = useState('');
  const [interestedCollege, setInterestedCollege] = useState('');
  const [careerGoal, setCareerGoal] = useState('');
  const [entranceScore, setEntranceScore] = useState(0);

  // Booking states
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('10:00 AM');
  const [bookReason, setBookReason] = useState('Career Guidance');

  // Upload states
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadType, setUploadType] = useState('MARKSHEET');

  const [savingProfile, setSavingProfile] = useState(false);
  const [bookingApp, setBookingApp] = useState(false);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  const loadData = async () => {
    try {
      const profData = await api.getProfile();
      setProfile(profData);
      
      // Load form fields
      setAge(profData.age || 18);
      setGender(profData.gender || 'Male');
      setAddress(profData.address || '');
      setDistrict(profData.district || '');
      setAreaType(profData.areaType || 'Urban');
      setMark10th(profData.mark10th || 70);
      setMark12th(profData.mark12th || 70);
      setAttendance(profData.attendance || 85);
      setArrearHistory(profData.arrearHistory || 'No');
      setParentEducation(profData.parentEducation || 'School');
      setParentOccupation(profData.parentOccupation || 'Agriculture');
      setFamilyIncome(profData.familyIncome || 150000);
      setStudyHours(profData.studyHours || 4);
      setStudyInterest(profData.studyInterest || 'Medium');
      setFinancialProblems(profData.financialProblems || 'No');
      setEarlyMarriageRisk(profData.earlyMarriageRisk || 'No');
      setFamilySupport(profData.familySupport || 'Yes');
      setWorkingStudent(profData.workingStudent || 'No');
      setHealthIssues(profData.healthIssues || 'No');
      setInternetAccess(profData.internetAccess || 'Yes');
      setInterestedCourse(profData.interestedCourse || '');
      setInterestedCollege(profData.interestedCollege || '');
      setCareerGoal(profData.careerGoal || '');
      setEntranceScore(profData.entranceScore || 0);

      // Load other datasets
      const pred = await api.getPrediction();
      setPrediction(pred);

      const sch = await api.getEligibleScholarships();
      setScholarships(sch);

      const cols = await api.getRecommendedColleges();
      setColleges(cols);

      const apps = await api.getStudentAppointments();
      setAppointments(apps);

      const docs = await api.getUploadedDocuments();
      setDocuments(docs);

      const notifs = await api.getNotifications();
      setNotifications(notifs);

    } catch (err) {
      console.error("Failed to load student dashboard resources: ", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const payload = {
        age, gender, address, district, areaType,
        mark10th, mark12th, attendance, arrearHistory,
        parentEducation, parentOccupation, familyIncome,
        studyHours, studyInterest, financialProblems,
        earlyMarriageRisk, familySupport, workingStudent,
        healthIssues, internetAccess, interestedCourse,
        interestedCollege, careerGoal, entranceScore
      };
      await api.updateProfile(payload);
      // Re-trigger prediction dynamically on profile update
      const pred = await api.getPrediction();
      setPrediction(pred);
      const sch = await api.getEligibleScholarships();
      setScholarships(sch);
      const cols = await api.getRecommendedColleges();
      setColleges(cols);
      
      alert("Academic and socio-economic profile saved successfully! AI predictions updated.");
    } catch (err) {
      alert("Error updating profile. Verify parameters.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleBookSlot = async (e) => {
    e.preventDefault();
    if (!bookDate) {
      alert("Choose a valid date.");
      return;
    }
    setBookingApp(true);
    try {
      await api.bookAppointment(bookDate, bookTime, bookReason);
      const apps = await api.getStudentAppointments();
      setAppointments(apps);
      setBookDate('');
      alert("Counseling session booked successfully! A counselor will review it shortly.");
    } catch (err) {
      alert("Error booking appointment slot.");
    } finally {
      setBookingApp(false);
    }
  };

  const handleUploadDoc = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      alert("Please select a file to upload.");
      return;
    }
    setUploadingDoc(true);
    try {
      await api.uploadDocument(uploadFile, uploadType);
      const docs = await api.getUploadedDocuments();
      setDocuments(docs);
      setUploadFile(null);
      alert("Document uploaded successfully and registered in Document Center.");
    } catch (err) {
      alert("Error uploading file. Limit size to 10MB.");
    } finally {
      setUploadingDoc(false);
    }
  };

  const handleNotificationRead = async (id) => {
    try {
      await api.markNotificationRead(id);
      const notifs = await api.getNotifications();
      setNotifications(notifs);
    } catch (err) {
      console.error(err);
    }
  };

  const calculateProfileCompletion = () => {
    if (!profile) return 0;
    let filled = 0;
    const fields = [
      profile.age, profile.gender, profile.address, profile.district, profile.areaType,
      profile.mark10th, profile.mark12th, profile.attendance, profile.parentEducation,
      profile.parentOccupation, profile.familyIncome, profile.interestedCourse, profile.interestedCollege
    ];
    fields.forEach(f => { if (f) filled++; });
    return Math.round((filled / fields.length) * 100);
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}><RefreshCw className="animate-spin" style={{ margin: '0 auto 1rem auto' }} /> Loading student records and AI predictions...</div>;
  }

  return (
    <div className="main-content">
      {/* HEADER ACTIONS */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Student Portal</h2>
          <p style={{ color: 'var(--text-muted)' }}>Check your AI dropout risk probability, book counseling, and apply for matched scholarships.</p>
        </div>
        <button onClick={() => window.print()} className="btn btn-secondary">
          <FileText size={16} /> Export Student Report
        </button>
      </div>

      {/* RENDER ACTIVE TAB */}
      {activeTab === 'prediction' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="dashboard-grid">
            {/* GAUGE CARD */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="card-title-container">
                <h3>AI Discontinuance Risk Score</h3>
              </div>
              {prediction ? (
                <PredictionGauge 
                  score={prediction.risk_score} 
                  category={prediction.risk_category} 
                  confidence={prediction.confidence_score} 
                />
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>Profile data incomplete. Fill your profile to generate predictions.</div>
              )}
            </div>

            {/* COMPLETION PROGRESS CARD */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="card-title-container">
                <h3>Profile Completion</h3>
              </div>
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary-color)' }}>{calculateProfileCompletion()}%</div>
                <div style={{ width: '100%', height: '10px', backgroundColor: 'var(--border-color)', borderRadius: '5px', overflow: 'hidden', margin: '1rem 0' }}>
                  <div style={{ width: `${calculateProfileCompletion()}%`, height: '100%', backgroundColor: 'var(--primary-light)' }} />
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Complete all academic, family, and economic fields to improve prediction confidence.</p>
              </div>
            </div>
          </div>

          <div className="grid-cols-2">
            {/* KEY DRIVERS / REASONS CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>Key Discontinuance Risk Drivers</h3>
              </div>
              {prediction && prediction.reasons ? (
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem' }}>
                  {(Array.isArray(prediction.reasons) ? prediction.reasons : (prediction.reasons || '').split(';')).map((reason, i) => {
                    const trimmed = (reason || '').trim();
                    if (!trimmed) return null;
                    const firstSpaceIndex = trimmed.indexOf(' ');
                    const firstWord = firstSpaceIndex !== -1 ? trimmed.substring(0, firstSpaceIndex) : trimmed;
                    const restOfText = firstSpaceIndex !== -1 ? trimmed.substring(firstSpaceIndex) : '';
                    return (
                      <li key={i} style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                        <strong>{firstWord}</strong> {restOfText}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No risk calculations computed yet.</p>
              )}
            </div>

            {/* RECOMMENDATIONS CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>Counselor Recommendation Roadmap</h3>
              </div>
              {prediction && prediction.suggestions ? (
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem' }}>
                  {(Array.isArray(prediction.suggestions) ? prediction.suggestions : (prediction.suggestions || '').split(';')).map((sug, i) => {
                    const trimmed = (sug || '').trim();
                    if (!trimmed) return null;
                    return (
                      <li key={i} style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                        {trimmed}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No recommendations generated.</p>
              )}
            </div>
          </div>

          {/* COLLEGE RECOMMENDATIONS LIST */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-title-container">
              <h3>AI College Cutoff Recommendations</h3>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>College Name</th>
                    <th>Location</th>
                    <th>Min Cutoff</th>
                    <th>Annual Tuition Fee</th>
                    <th>Hostel</th>
                    <th>Placement Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {colleges.map(col => (
                    <tr key={col.id}>
                      <td style={{ fontWeight: '600' }}>{col.name}</td>
                      <td>{col.location}</td>
                      <td>{col.cutoff}</td>
                      <td>₹{col.fees.toLocaleString()}</td>
                      <td>
                        <span className={`badge ${col.hostelFacilities === 'Yes' ? 'badge-low' : 'badge-high'}`}>
                          {col.hostelFacilities === 'Yes' ? 'Available' : 'None'}
                        </span>
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--success-color)' }}>{col.placementRate}%</td>
                    </tr>
                  ))}
                  {colleges.length === 0 && (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No matched colleges found. Complete profile details with correct 12th marks.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="card" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="card-title-container">
            <h3>Academic and Socio-Economic Details Form</h3>
          </div>
          <form onSubmit={handleUpdateProfile}>
            <h4>1. Personal & Area Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" className="form-control" value={age} onChange={e => setAge(parseInt(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-control" value={gender} onChange={e => setGender(e.target.value)}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">District</label>
                <input type="text" className="form-control" value={district} onChange={e => setDistrict(e.target.value)} placeholder="e.g. Salem" />
              </div>
              <div className="form-group">
                <label className="form-label">Area Type</label>
                <select className="form-control" value={areaType} onChange={e => setAreaType(e.target.value)}>
                  <option value="Urban">Urban</option>
                  <option value="Rural">Rural</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Full Address</label>
              <input type="text" className="form-control" value={address} onChange={e => setAddress(e.target.value)} placeholder="Street name, Village, District" />
            </div>

            <hr style={{ margin: '2rem 0', borderColor: 'var(--border-color)' }} />

            <h4>2. Academic Details</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">10th Overall Marks (%)</label>
                <input type="number" step="0.1" className="form-control" value={mark10th} onChange={e => setMark10th(parseFloat(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">12th Overall Marks (%)</label>
                <input type="number" step="0.1" className="form-control" value={mark12th} onChange={e => setMark12th(parseFloat(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">School Attendance (%)</label>
                <input type="number" step="0.1" className="form-control" value={attendance} onChange={e => setAttendance(parseFloat(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">History of Arrears/Fails</label>
                <select className="form-control" value={arrearHistory} onChange={e => setArrearHistory(e.target.value)}>
                  <option value="No">No History</option>
                  <option value="Yes">Yes, has Fails/Arrears</option>
                </select>
              </div>
            </div>

            <hr style={{ margin: '2rem 0', borderColor: 'var(--border-color)' }} />

            <h4>3. Family & Socio-Economic Risk Factors</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Parent Education</label>
                <select className="form-control" value={parentEducation} onChange={e => setParentEducation(e.target.value)}>
                  <option value="None">No Formal Education</option>
                  <option value="School">School Level</option>
                  <option value="College">College Graduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Parent Occupation</label>
                <input type="text" className="form-control" value={parentOccupation} onChange={e => setParentOccupation(e.target.value)} placeholder="e.g. Daily Laborer, Agriculture" />
              </div>
              <div className="form-group">
                <label className="form-label">Annual Family Income (₹)</label>
                <input type="number" className="form-control" value={familyIncome} onChange={e => setFamilyIncome(parseFloat(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Study Hours per Day</label>
                <input type="number" className="form-control" value={studyHours} onChange={e => setStudyHours(parseFloat(e.target.value))} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Are you facing financial problems?</label>
                <select className="form-control" value={financialProblems} onChange={e => setFinancialProblems(e.target.value)}>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Early Marriage Risk inside family?</label>
                <select className="form-control" value={earlyMarriageRisk} onChange={e => setEarlyMarriageRisk(e.target.value)}>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Does your family support higher studies?</label>
                <select className="form-control" value={familySupport} onChange={e => setFamilySupport(e.target.value)}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Are you a working student?</label>
                <select className="form-control" value={workingStudent} onChange={e => setWorkingStudent(e.target.value)}>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Any chronic health issues?</label>
                <select className="form-control" value={healthIssues} onChange={e => setHealthIssues(e.target.value)}>
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Internet access at home?</label>
                <select className="form-control" value={internetAccess} onChange={e => setInternetAccess(e.target.value)}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Study Motivation level</label>
                <select className="form-control" value={studyInterest} onChange={e => setStudyInterest(e.target.value)}>
                  <option value="High">High Interest</option>
                  <option value="Medium">Medium Interest</option>
                  <option value="Low">Low Interest</option>
                </select>
              </div>
            </div>

            <hr style={{ margin: '2rem 0', borderColor: 'var(--border-color)' }} />

            <h4>4. Aspirations & Entrance Exams</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Interested Degree Course</label>
                <input type="text" className="form-control" value={interestedCourse} onChange={e => setInterestedCourse(e.target.value)} placeholder="e.g. B.E. Computer Science" />
              </div>
              <div className="form-group">
                <label className="form-label">Interested College Preference</label>
                <input type="text" className="form-control" value={interestedCollege} onChange={e => setInterestedCollege(e.target.value)} placeholder="e.g. Madras Institute of Technology" />
              </div>
              <div className="form-group">
                <label className="form-label">Ultimate Career Goal</label>
                <input type="text" className="form-control" value={careerGoal} onChange={e => setCareerGoal(e.target.value)} placeholder="e.g. Software Developer, Bank Manager" />
              </div>
              <div className="form-group">
                <label className="form-label">Entrance Exam Marks (if any)</label>
                <input type="number" className="form-control" value={entranceScore} onChange={e => setEntranceScore(parseFloat(e.target.value))} />
              </div>
            </div>

            <button type="submit" disabled={savingProfile} className="btn btn-primary" style={{ marginTop: '1.5rem', width: '220px' }}>
              {savingProfile ? 'Saving profile...' : 'Save Profile & Update'}
            </button>
          </form>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="card" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="card-title-container">
            <h3>Document Center</h3>
          </div>
          
          <div className="alert alert-info">
            <HelpCircle size={18} />
            Please upload your certificates to complete the verification checklist for scholarship claims and counseling schedules.
          </div>

          <form onSubmit={handleUploadDoc} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
            <div className="form-group" style={{ margin: 0, flex: 1 }}>
              <label className="form-label">Certificate Type</label>
              <select className="form-control" value={uploadType} onChange={e => setUploadType(e.target.value)}>
                <option value="MARKSHEET">12th Marksheet</option>
                <option value="TRANSFER_CERT">Transfer Certificate (TC)</option>
                <option value="INCOME_CERT">Income Certificate</option>
                <option value="AADHAAR">Aadhaar Card Copy</option>
                <option value="PHOTO">Passport Photo</option>
                <option value="OTHER">Other Documents</option>
              </select>
            </div>
            
            <div className="form-group" style={{ margin: 0, flex: 2 }}>
              <label className="form-label">Choose Document File</label>
              <input 
                type="file" 
                className="form-control" 
                onChange={e => setUploadFile(e.target.files[0])} 
              />
            </div>

            <button type="submit" disabled={uploadingDoc} className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>
              {uploadingDoc ? 'Uploading...' : 'Upload File'}
            </button>
          </form>

          <h4>Registered Documents ({documents.length})</h4>
          <div className="document-list" style={{ marginTop: '1rem' }}>
            {documents.map(doc => (
              <div key={doc.id} className="document-item">
                <div>
                  <h5 style={{ margin: 0, fontSize: '0.95rem' }}>{doc.fileName}</h5>
                  <span className="badge badge-low" style={{ fontSize: '0.65rem' }}>{doc.fileType}</span>
                </div>
                <a href={`http://localhost:8080${doc.fileUrl}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  View File
                </a>
              </div>
            ))}
            {documents.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                No uploaded certificates found in your profile folder.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'counseling' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-2">
            {/* BOOKING SLOT CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>Book Counseling Slot</h3>
              </div>
              <form onSubmit={handleBookSlot}>
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input 
                    type="date" 
                    required 
                    className="form-control" 
                    value={bookDate} 
                    onChange={e => setBookDate(e.target.value)} 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Time Slot</label>
                  <select className="form-control" value={bookTime} onChange={e => setBookTime(e.target.value)}>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="03:30 PM">03:30 PM</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Reason for Counseling</label>
                  <input 
                    type="text" 
                    required 
                    className="form-control" 
                    value={bookReason} 
                    onChange={e => setBookReason(e.target.value)} 
                    placeholder="e.g. Higher study financial concerns, Course selection help"
                  />
                </div>
                <button type="submit" disabled={bookingApp} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  {bookingApp ? 'Booking slot...' : 'Schedule Counseling Session'}
                </button>
              </form>
            </div>

            {/* SESSIONS SCHEDULE CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>Your Booked Counseling Sessions</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {appointments.map(app => (
                  <div key={app.id} style={{ 
                    border: '1.5px solid var(--border-color)', 
                    borderRadius: '12px', 
                    padding: '1.2rem',
                    backgroundColor: app.status === 'APPROVED' ? '#eff6ff' : '#ffffff' 
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1rem' }}>Prof. Amit Verma</h4>
                      <span className={`badge ${app.status === 'APPROVED' ? 'badge-low' : app.status === 'PENDING' ? 'badge-medium' : 'badge-high'}`}>
                        {app.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <span>Date: <strong>{app.date}</strong> | Time: <strong>{app.time}</strong></span>
                      <span>Reason: {app.reason}</span>
                    </div>
                    {app.status === 'APPROVED' && app.videoLink && (
                      <div style={{ marginTop: '1rem' }}>
                        <a href={app.videoLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ backgroundColor: 'var(--success-color)' }}>
                          <Video size={14} /> Join Video Meet
                        </a>
                      </div>
                    )}
                    {app.notes && (
                      <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                        <strong style={{ fontSize: '0.85rem' }}>Counseling Notes:</strong>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{app.notes}</p>
                      </div>
                    )}
                    {app.recommendations && (
                      <div style={{ marginTop: '0.5rem' }}>
                        <strong style={{ fontSize: '0.85rem' }}>Recommendations:</strong>
                        <p style={{ fontSize: '0.85rem', color: 'var(--primary-color)', marginTop: '0.25rem' }}>{app.recommendations}</p>
                      </div>
                    )}
                  </div>
                ))}
                {appointments.length === 0 && (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                    No scheduled sessions booked yet. Use the form to book.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'scholarships' && (
        <div className="card" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="card-title-container">
            <h3>Matched Government Scholarships</h3>
          </div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>These government schemes and financial aid scholarships are matched dynamically based on your family income and 12th cutoff scores.</p>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Scholarship Name</th>
                  <th>Funding Authority</th>
                  <th>Annual Amount</th>
                  <th>Min GPA Needed</th>
                  <th>Max Income Bracket</th>
                  <th>Action Link</th>
                </tr>
              </thead>
              <tbody>
                {scholarships.map(sch => (
                  <tr key={sch.id}>
                    <td style={{ fontWeight: '600' }}>{sch.name}</td>
                    <td>{sch.type} Government</td>
                    <td style={{ fontWeight: '700', color: 'var(--success-color)' }}>₹{sch.amount.toLocaleString()}</td>
                    <td>{sch.minimumGpa} GPA</td>
                    <td>₹{sch.maxFamilyIncome.toLocaleString()}</td>
                    <td>
                      <a href={sch.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm" style={{ color: 'var(--primary-color)' }}>
                        Apply Portal
                      </a>
                    </td>
                  </tr>
                ))}
                {scholarships.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No matched scholarships. Ensure your income and marks details are correct in your profile.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'chatbot' && (
        <div style={{ maxWidth: '800px', margin: '0 auto', animation: 'fadeIn 0.3s ease-out' }}>
          <ChatbotWidget />
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="card-title-container">
            <h3>Notifications Center</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {notifications.map(notif => (
              <div key={notif.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1rem 1.5rem',
                border: '1.5px solid var(--border-color)',
                borderRadius: '12px',
                backgroundColor: notif.read ? '#ffffff' : '#eff6ff'
              }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <Bell size={20} style={{ color: notif.read ? 'var(--text-muted)' : 'var(--primary-color)' }} />
                  <div>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: notif.read ? 'normal' : '600' }}>
                      {notif.message}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.type} Notification</span>
                  </div>
                </div>
                {!notif.read && (
                  <button onClick={() => handleNotificationRead(notif.id)} className="btn btn-secondary btn-sm">
                    Mark Read
                  </button>
                )}
              </div>
            ))}
            {notifications.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                No notifications received in your mailbox.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// --- COUNSELOR PORTAL ---
// ==========================================
const CounselorPortal = ({ activeTab }) => {
  const [students, setStudents] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form notes states
  const [sessionNotes, setSessionNotes] = useState('');
  const [sessionRecs, setSessionRecs] = useState('');
  const [videoLink, setVideoLink] = useState('');
  const [appStatus, setAppStatus] = useState('APPROVED');
  const [savingAppId, setSavingAppId] = useState(null);

  const loadCounselorData = async () => {
    try {
      const studs = await api.getCounselorStudents();
      setStudents(studs);

      const apps = await api.getCounselorAppointments();
      setAppointments(apps);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCounselorData();
  }, []);

  const handleUpdateAppointment = async (e, id) => {
    e.preventDefault();
    setSavingAppId(id);
    try {
      await api.updateAppointmentDetails(id, appStatus, sessionNotes, sessionRecs, videoLink);
      const apps = await api.getCounselorAppointments();
      setAppointments(apps);
      setSessionNotes('');
      setSessionRecs('');
      setVideoLink('');
      alert("Counseling session metrics, video link, and recommendations submitted successfully!");
    } catch (err) {
      alert("Error saving session logs.");
    } finally {
      setSavingAppId(null);
    }
  };

  const selectStudentDetails = (student) => {
    setSelectedStudent(student);
  };

  const getRiskBadge = (cat) => {
    if (cat === 'LOW_RISK') return <span className="badge badge-low">Low Risk</span>;
    if (cat === 'MEDIUM_RISK') return <span className="badge badge-medium">Medium Risk</span>;
    return <span className="badge badge-high">High Risk</span>;
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}><RefreshCw className="animate-spin" style={{ margin: '0 auto 1rem auto' }} /> Loading counselor portal metrics...</div>;
  }

  return (
    <div className="main-content">
      <div style={{ marginBottom: '2rem' }}>
        <h2>Counselor Dashboard</h2>
        <p style={{ color: 'var(--text-muted)' }}>Identify high-risk dropouts, manage appointments, and log guidance recommendations.</p>
      </div>

      {activeTab === 'students' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-3">
            {/* STUDENTS LIST CARD */}
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-title-container">
                <h3>Assigned Student Portals</h3>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>12th Marks</th>
                      <th>Attendance</th>
                      <th>Family Income</th>
                      <th>Risk Classification</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(stud => (
                      <tr key={stud.id}>
                        <td style={{ fontWeight: '600' }}>{stud.user.name}</td>
                        <td>{stud.mark12th}%</td>
                        <td>{stud.attendance}%</td>
                        <td>₹{stud.familyIncome.toLocaleString()}</td>
                        <td>{getRiskBadge(stud.riskCategory)}</td>
                        <td>
                          <button onClick={() => selectStudentDetails(stud)} className="btn btn-secondary btn-sm">
                            Inspect Profile
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* STUDENT QUICK STATS SUMMARY */}
            <div className="card">
              <div className="card-title-container">
                <h3>Priority Checklist</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span>Total Students</span>
                  <strong>{students.length}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span>High Risk Profiles</span>
                  <strong style={{ color: 'var(--danger-color)' }}>
                    {students.filter(s => s.riskCategory === 'HIGH_RISK').length}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <span>Medium Risk Profiles</span>
                  <strong style={{ color: 'var(--warning-color)' }}>
                    {students.filter(s => s.riskCategory === 'MEDIUM_RISK').length}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* INSPECTOR DETAILS COMPONENT */}
          {selectedStudent && (
            <div className="card animate-fade-in" style={{ marginTop: '2rem', border: '1.5px solid var(--primary-light)' }}>
              <div className="card-title-container">
                <h3>Profile Inspector: {selectedStudent.user.name}</h3>
                <button onClick={() => setSelectedStudent(null)} className="btn btn-secondary btn-sm">Close</button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <h4>1. Personal & Contact</h4>
                  <p>Age/Gender: {selectedStudent.age} / {selectedStudent.gender}</p>
                  <p>District: {selectedStudent.district} ({selectedStudent.areaType})</p>
                  <p>Address: {selectedStudent.address}</p>
                </div>
                <div>
                  <h4>2. Academic Ledger</h4>
                  <p>10th Marks: {selectedStudent.mark10th}%</p>
                  <p>12th Marks: {selectedStudent.mark12th}%</p>
                  <p>Attendance: {selectedStudent.attendance}%</p>
                  <p>History of Arrears: {selectedStudent.arrearHistory}</p>
                </div>
                <div>
                  <h4>3. Socio-Economic Risks</h4>
                  <p>Parent Education: {selectedStudent.parentEducation}</p>
                  <p>Family Income: ₹{selectedStudent.familyIncome.toLocaleString()}/yr</p>
                  <p>Financial Problems: {selectedStudent.financialProblems}</p>
                  <p>Early Marriage Risk: {selectedStudent.earlyMarriageRisk}</p>
                </div>
                <div>
                  <h4>4. Risk Prediction Cache</h4>
                  <p>AI Score: <strong>{selectedStudent.riskScore}%</strong></p>
                  <p>Risk Class: <strong>{selectedStudent.riskCategory}</strong></p>
                  <p>Confidence: {selectedStudent.confidenceScore}%</p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <h4>AI Calculated Risk Factors:</h4>
                <p style={{ color: 'var(--danger-color)', fontStyle: 'italic' }}>{selectedStudent.reasons || "No risk factors logged."}</p>
                
                <h4 style={{ marginTop: '1rem' }}>AI Recommendation Guidelines:</h4>
                <p style={{ color: 'var(--primary-color)' }}>{selectedStudent.suggestions || "No recommendations generated."}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'appointments' && (
        <div className="card" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="card-title-container">
            <h3>Guidance Appointments & Meeting Logger</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {appointments.map(app => (
              <div key={app.id} style={{ 
                border: '1.5px solid var(--border-color)', 
                borderRadius: '16px', 
                padding: '1.8rem',
                backgroundColor: app.status === 'APPROVED' ? '#eff6ff' : '#ffffff' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Student Name: {app.student.name}</h4>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Date: <strong>{app.date}</strong> | Slot: <strong>{app.time}</strong></span>
                  </div>
                  <span className={`badge ${app.status === 'APPROVED' ? 'badge-low' : app.status === 'PENDING' ? 'badge-medium' : 'badge-high'}`}>
                    {app.status}
                  </span>
                </div>

                <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}><strong>Student Query Reason:</strong> {app.reason}</p>

                {/* LOGGING DETAILS FORM FOR COUNSELOR */}
                <form onSubmit={(e) => handleUpdateAppointment(e, app.id)} style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Appointment Action</label>
                      <select className="form-control" defaultValue={app.status} onChange={e => setAppStatus(e.target.value)}>
                        <option value="APPROVED">APPROVE SESSION</option>
                        <option value="COMPLETED">COMPLETE & LOG</option>
                        <option value="CANCELLED">CANCEL SESSION</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Video Meeting URL (Google Meet / Zoom)</label>
                      <input 
                        type="url" 
                        className="form-control" 
                        placeholder="https://meet.google.com/..." 
                        defaultValue={app.videoLink}
                        onChange={e => setVideoLink(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Counseling Session Case Notes</label>
                    <textarea 
                      className="form-control" 
                      rows="3" 
                      placeholder="Enter details of student circumstances, psychological/family constraints..."
                      defaultValue={app.notes}
                      onChange={e => setSessionNotes(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Educational & Career Recommendations Roadmap</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="e.g. Apply for Girls Incentive scheme, Refer to Polytechnic CSE department"
                      defaultValue={app.recommendations}
                      onChange={e => setSessionRecs(e.target.value)}
                    />
                  </div>

                  <button type="submit" disabled={savingAppId === app.id} className="btn btn-primary btn-sm" style={{ width: '180px' }}>
                    {savingAppId === app.id ? 'Saving Logs...' : 'Submit Session Logs'}
                  </button>
                </form>
              </div>
            ))}
            {appointments.length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                No counseling slots booked.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// --- ADMIN PORTAL ---
// ==========================================
const AdminPortal = ({ activeTab }) => {
  const [analytics, setAnalytics] = useState(null);
  const [colleges, setColleges] = useState([]);
  const [courses, setCourses] = useState([]);
  const [scholarships, setScholarships] = useState([]);
  
  // Model state
  const [algorithm, setAlgorithm] = useState('Random Forest');
  const [modelMetrics, setModelMetrics] = useState(null);
  const [training, setTraining] = useState(false);
  const [loading, setLoading] = useState(true);

  // Catalog forms states
  const [newColName, setNewColName] = useState('');
  const [newColCut, setNewColCut] = useState(150.0);
  const [newColLoc, setNewColLoc] = useState('');
  const [newColFee, setNewColFee] = useState(10000.0);
  const [newColHost, setNewColHost] = useState('Yes');
  const [newColPlacement, setNewColPlacement] = useState(80.0);
  const [newColTrans, setNewColTrans] = useState('Yes');

  const [newCourName, setNewCourName] = useState('');
  const [newCourDur, setNewCourDur] = useState('3 Years');
  const [newCourDesc, setNewCourDesc] = useState('');

  const [newSchName, setNewSchName] = useState('');
  const [newSchType, setNewSchType] = useState('State');
  const [newSchAmt, setNewSchAmt] = useState(10000.0);
  const [newSchGpa, setNewSchGpa] = useState(6.0);
  const [newSchInc, setNewSchInc] = useState(250000.0);
  const [newSchDead, setNewSchDead] = useState('');
  const [newSchLink, setNewSchLink] = useState('');
  const [newSchDesc, setNewSchDesc] = useState('');

  const loadAdminResources = async () => {
    try {
      const stats = await api.getAdminAnalytics();
      setAnalytics(stats);

      const cols = await api.getAdminColleges();
      setColleges(cols);

      const crs = await api.getAdminCourses();
      setCourses(crs);

      const schs = await api.getAdminScholarships();
      setScholarships(schs);

      const modelInfo = await api.getModelMetrics();
      setModelMetrics(modelInfo);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminResources();
  }, []);

  const handleTrainModel = async (e) => {
    e.preventDefault();
    setTraining(true);
    try {
      const updatedInfo = await api.trainModel(algorithm);
      setModelMetrics(updatedInfo);
      alert(`Model successfully re-trained using: ${algorithm}. Metrics updated.`);
    } catch (err) {
      alert("Error training ML model.");
    } finally {
      setTraining(false);
    }
  };

  const handleAddCollege = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: newColName,
        cutoff: newColCut,
        location: newColLoc,
        fees: newColFee,
        hostelFacilities: newColHost,
        placementRate: newColPlacement,
        transportFacilities: newColTrans
      };
      await api.addCollege(payload);
      const cols = await api.getAdminColleges();
      setColleges(cols);
      setNewColName('');
      setNewColLoc('');
      alert("College added to catalog.");
    } catch (err) {
      alert("Error saving college.");
    }
  };

  const handleDeleteCollege = async (id) => {
    if (!confirm("Are you sure you want to delete this college?")) return;
    try {
      await api.deleteAdminCollege(id);
      const cols = await api.getAdminColleges();
      setColleges(cols);
    } catch (err) {
      alert("Error deleting college.");
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: newCourName,
        duration: newCourDur,
        description: newCourDesc
      };
      await api.addCourse(payload);
      const crs = await api.getAdminCourses();
      setCourses(crs);
      setNewCourName('');
      setNewCourDesc('');
      alert("Course catalog updated.");
    } catch (err) {
      alert("Error saving course.");
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    try {
      await api.deleteAdminCourse(id);
      const crs = await api.getAdminCourses();
      setCourses(crs);
    } catch (err) {
      alert("Error deleting course.");
    }
  };

  const handleAddScholarship = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: newSchName,
        type: newSchType,
        amount: newSchAmt,
        minimumGpa: newSchGpa,
        maxFamilyIncome: newSchInc,
        deadline: newSchDead,
        link: newSchLink,
        description: newSchDesc
      };
      await api.addScholarship(payload);
      const schs = await api.getAdminScholarships();
      setScholarships(schs);
      setNewSchName('');
      setNewSchLink('');
      setNewSchDesc('');
      alert("Scholarship catalog updated.");
    } catch (err) {
      alert("Error saving scholarship.");
    }
  };

  const handleDeleteScholarship = async (id) => {
    if (!confirm("Are you sure you want to delete this scholarship?")) return;
    try {
      await api.deleteAdminScholarship(id);
      const schs = await api.getAdminScholarships();
      setScholarships(schs);
    } catch (err) {
      alert("Error deleting scholarship.");
    }
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}><RefreshCw className="animate-spin" style={{ margin: '0 auto 1rem auto' }} /> Loading administrator catalog resources...</div>;
  }

  // Prep Recharts data
  const riskDistributionData = [
    { name: 'Low Risk', value: analytics?.lowRiskStudents || 0, color: 'var(--success-color)' },
    { name: 'Medium Risk', value: analytics?.mediumRiskStudents || 0, color: 'var(--warning-color)' },
    { name: 'High Risk', value: analytics?.highRiskStudents || 0, color: 'var(--danger-color)' }
  ];

  const enrollmentSuccessData = [
    { name: 'Total Registered', count: analytics?.totalStudents || 0 },
    { name: 'Assigned Counselor', count: analytics?.totalStudents || 0 },
    { name: 'Scholarship Matches', count: scholarships.length }
  ];

  return (
    <div className="main-content">
      <div style={{ marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
        <p style={{ color: 'var(--text-muted)' }}>Configure systemic databases, look up model accuracy, and run prediction trainings.</p>
      </div>

      {activeTab === 'analytics' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          {/* STATS HIGHLIGHTS */}
          <div className="dashboard-grid">
            <div className="card stat-card">
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Total Registered Students</p>
                <div className="stat-value">{analytics?.totalStudents}</div>
              </div>
              <div className="stat-icon"><UserIcon /></div>
            </div>

            <div className="card stat-card">
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>High Risk Dropouts</p>
                <div className="stat-value" style={{ color: 'var(--danger-color)' }}>{analytics?.highRiskStudents}</div>
              </div>
              <div className="stat-icon" style={{ color: 'var(--danger-color)', backgroundColor: '#fee2e2' }}><ShieldAlert /></div>
            </div>

            <div className="card stat-card">
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Active Counselors</p>
                <div className="stat-value">{analytics?.counselors}</div>
              </div>
              <div className="stat-icon"><Calendar /></div>
            </div>

            <div className="card stat-card">
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Average 12th Score</p>
                <div className="stat-value" style={{ color: 'var(--primary-color)' }}>{analytics?.averageMarks}%</div>
              </div>
              <div className="stat-icon"><GraduationCap /></div>
            </div>
          </div>

          {/* CHARTS CONTAINER */}
          <div className="grid-cols-2">
            {/* PIE CHART FOR RISK RATIO */}
            <div className="card" style={{ minHeight: '340px' }}>
              <div className="card-title-container">
                <h3>AI Dropout Risk Distribution</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskDistributionData.filter(d => d.value > 0)}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {riskDistributionData.filter(d => d.value > 0).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* BAR CHART FOR ENROLLMENT PATHWAY */}
            <div className="card" style={{ minHeight: '340px' }}>
              <div className="card-title-container">
                <h3>Counseling Funnel Analytics</h3>
              </div>
              <div style={{ height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={enrollmentSuccessData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="var(--primary-color)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'colleges' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-3">
            {/* ADD COLLEGE FORM */}
            <div className="card">
              <div className="card-title-container">
                <h3>Add New College</h3>
              </div>
              <form onSubmit={handleAddCollege}>
                <div className="form-group">
                  <label className="form-label">College Name</label>
                  <input type="text" required className="form-control" value={newColName} onChange={e => setNewColName(e.target.value)} placeholder="e.g. Government Engineering College" />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input type="text" required className="form-control" value={newColLoc} onChange={e => setNewColLoc(e.target.value)} placeholder="e.g. Coimbatore" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Min Cutoff</label>
                    <input type="number" step="0.1" className="form-control" value={newColCut} onChange={e => setNewColCut(parseFloat(e.target.value))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Annual Fees (₹)</label>
                    <input type="number" className="form-control" value={newColFee} onChange={e => setNewColFee(parseFloat(e.target.value))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Hostel</label>
                    <select className="form-control" value={newColHost} onChange={e => setNewColHost(e.target.value)}>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Placement Rate (%)</label>
                    <input type="number" step="0.1" className="form-control" value={newColPlacement} onChange={e => setNewColPlacement(parseFloat(e.target.value))} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <Plus size={16} /> Save College Record
                </button>
              </form>
            </div>

            {/* COLLEGES TABLE */}
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-title-container">
                <h3>Colleges Catalog Database ({colleges.length})</h3>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Location</th>
                      <th>Cutoff</th>
                      <th>Fees</th>
                      <th>Placement</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {colleges.map(col => (
                      <tr key={col.id}>
                        <td style={{ fontWeight: '600' }}>{col.name}</td>
                        <td>{col.location}</td>
                        <td>{col.cutoff}</td>
                        <td>₹{col.fees.toLocaleString()}</td>
                        <td>{col.placementRate}%</td>
                        <td>
                          <button onClick={() => handleDeleteCollege(col.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'courses' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-3">
            {/* ADD COURSE FORM */}
            <div className="card">
              <div className="card-title-container">
                <h3>Add New Course</h3>
              </div>
              <form onSubmit={handleAddCourse}>
                <div className="form-group">
                  <label className="form-label">Course Name</label>
                  <input type="text" required className="form-control" value={newCourName} onChange={e => setNewCourName(e.target.value)} placeholder="e.g. B.E. Computer Science" />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration</label>
                  <select className="form-control" value={newCourDur} onChange={e => setNewCourDur(e.target.value)}>
                    <option value="4 Years">4 Years</option>
                    <option value="3 Years">3 Years</option>
                    <option value="3 Years (Diploma)">3 Years (Diploma)</option>
                    <option value="2 Years">2 Years</option>
                    <option value="1 Year">1 Year</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea required className="form-control" rows="3" value={newCourDesc} onChange={e => setNewCourDesc(e.target.value)} placeholder="Enter details of course study syllabus, future scope..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <Plus size={16} /> Save Course Record
                </button>
              </form>
            </div>

            {/* COURSES TABLE */}
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-title-container">
                <h3>Courses Database Catalog ({courses.length})</h3>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Duration</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(crs => (
                      <tr key={crs.id}>
                        <td style={{ fontWeight: '600', width: '25%' }}>{crs.name}</td>
                        <td style={{ width: '15%' }}>{crs.duration}</td>
                        <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{crs.description}</td>
                        <td>
                          <button onClick={() => handleDeleteCourse(crs.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'scholarships' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-3">
            {/* ADD SCHOLARSHIP FORM */}
            <div className="card">
              <div className="card-title-container">
                <h3>Add New Scholarship</h3>
              </div>
              <form onSubmit={handleAddScholarship}>
                <div className="form-group">
                  <label className="form-label">Scholarship Name</label>
                  <input type="text" required className="form-control" value={newSchName} onChange={e => setNewSchName(e.target.value)} placeholder="e.g. First Graduate Waiver" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-control" value={newSchType} onChange={e => setNewSchType(e.target.value)}>
                      <option value="State">State Govt</option>
                      <option value="Central">Central Govt</option>
                      <option value="Community">Community</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Annual Amount (₹)</label>
                    <input type="number" className="form-control" value={newSchAmt} onChange={e => setNewSchAmt(parseFloat(e.target.value))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Min GPA Needed</label>
                    <input type="number" step="0.1" className="form-control" value={newSchGpa} onChange={e => setNewSchGpa(parseFloat(e.target.value))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Max Family Income (₹)</label>
                    <input type="number" className="form-control" value={newSchInc} onChange={e => setNewSchInc(parseFloat(e.target.value))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Deadline</label>
                    <input type="date" required className="form-control" value={newSchDead} onChange={e => setNewSchDead(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Application Link</label>
                    <input type="url" required className="form-control" value={newSchLink} onChange={e => setNewSchLink(e.target.value)} placeholder="https://..." />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea required className="form-control" rows="2" value={newSchDesc} onChange={e => setNewSchDesc(e.target.value)} placeholder="Short eligibility descriptions..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  <Plus size={16} /> Save Scholarship Record
                </button>
              </form>
            </div>

            {/* SCHOLARSHIPS TABLE */}
            <div className="card" style={{ gridColumn: 'span 2' }}>
              <div className="card-title-container">
                <h3>Scholarships catalog Database ({scholarships.length})</h3>
              </div>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Min GPA</th>
                      <th>Max Income Limit</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scholarships.map(sch => (
                      <tr key={sch.id}>
                        <td style={{ fontWeight: '600' }}>{sch.name}</td>
                        <td>{sch.type}</td>
                        <td style={{ fontWeight: '600', color: 'var(--success-color)' }}>₹{sch.amount.toLocaleString()}</td>
                        <td>{sch.minimumGpa}</td>
                        <td>₹{sch.maxFamilyIncome.toLocaleString()}</td>
                        <td>
                          <button onClick={() => handleDeleteScholarship(sch.id)} className="btn btn-danger btn-sm" style={{ padding: '0.35rem' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'model' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div className="grid-cols-2">
            {/* TRAINING CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>AI Model Re-Training Control Panel</h3>
              </div>
              <form onSubmit={handleTrainModel}>
                <div className="form-group">
                  <label className="form-label">Select Classification Algorithm</label>
                  <select className="form-control" value={algorithm} onChange={e => setAlgorithm(e.target.value)}>
                    <option value="Random Forest">Random Forest Classifier (Default)</option>
                    <option value="Gradient Boosting">Gradient Boosting / XGBoost</option>
                    <option value="Logistic Regression">Logistic Regression Classifier</option>
                  </select>
                </div>
                <div className="alert alert-info">
                  <Database size={18} />
                  Re-training will call the Python ML engine to fit a new model using synthetic historical student dropout logs.
                </div>
                <button type="submit" disabled={training} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  {training ? (
                    <>
                      <RefreshCw className="animate-spin" size={16} /> Re-training Model Engine...
                    </>
                  ) : (
                    <>
                      <RefreshCw size={16} /> Trigger Model Training
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* PERFORMANCE METRICS CARD */}
            <div className="card">
              <div className="card-title-container">
                <h3>Active Model Performance Metrics</h3>
              </div>
              {modelMetrics ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div style={{ border: '1.5px solid var(--border-color)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Accuracy</span>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success-color)' }}>{modelMetrics.accuracy}%</div>
                    </div>
                    <div style={{ border: '1.5px solid var(--border-color)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>F1-Score</span>
                      <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-color)' }}>{modelMetrics.f1}%</div>
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div style={{ border: '1.5px solid var(--border-color)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Precision</span>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-dark)' }}>{modelMetrics.precision}%</div>
                    </div>
                    <div style={{ border: '1.5px solid var(--border-color)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Recall / Sensitivity</span>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-dark)' }}>{modelMetrics.recall}%</div>
                    </div>
                  </div>

                  {modelMetrics.matrix && (
                    <div style={{ border: '1.5px solid var(--border-color)', borderRadius: '10px', padding: '1rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '0.5rem', textAlign: 'center' }}>Confusion Matrix</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'center', fontSize: '0.9rem' }}>
                        <div>True Negative (Safe): <strong>{modelMetrics.matrix[0][0]}</strong> | False Positive (Type I Error): <strong>{modelMetrics.matrix[0][1]}</strong></div>
                        <div>False Negative (Type II Error): <strong>{modelMetrics.matrix[1][0]}</strong> | True Positive (Discontinued): <strong>{modelMetrics.matrix[1][1]}</strong></div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>No training metrics available.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// --- MAIN ROUTE COMPONENT ---
// ==========================================
const AppContent = () => {
  const user = api.getCurrentUser();
  const [activeTab, setActiveTab] = useState('');

  // Default active tabs on login redirect
  useEffect(() => {
    if (user.role === 'STUDENT') setActiveTab('prediction');
    else if (user.role === 'COUNSELOR') setActiveTab('students');
    else if (user.role === 'ADMIN') setActiveTab('analytics');
  }, [user.role]);

  return (
    <div className="app-container">
      {user.token && <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />}
      {user.role === 'STUDENT' && <StudentPortal activeTab={activeTab} />}
      {user.role === 'COUNSELOR' && <CounselorPortal activeTab={activeTab} />}
      {user.role === 'ADMIN' && <AdminPortal activeTab={activeTab} />}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <AppContent />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
