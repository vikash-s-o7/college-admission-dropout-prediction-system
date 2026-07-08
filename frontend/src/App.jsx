import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AiPrediction from './pages/AiPrediction';
import StudentDashboard from './pages/StudentDashboard';
import Academic from './pages/Academic';
import Counseling from './pages/Counseling';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminManagement from './pages/AdminManagement';
import DatasetManagement from './pages/DatasetManagement';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import ChatbotWidget from './components/ChatbotWidget';
import NotificationCenter from './components/NotificationCenter';
import { FileDown, Printer, Award, ShieldAlert } from 'lucide-react';
import { api } from './api';

// WRAPPER PAGES FOR SIMPLE VIEWPORT HOOKS WITH SIDEBAR
const ChatbotPage = () => (
  <div className="app-container">
    <Sidebar activeRole="STUDENT" />
    <main className="main-content">
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <ChatbotWidget />
      </div>
    </main>
  </div>
);

const StudentNotificationsPage = () => (
  <div className="app-container">
    <Sidebar activeRole="STUDENT" />
    <main className="main-content">
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <NotificationCenter />
      </div>
    </main>
  </div>
);

const StudentReportsPage = () => {
  const user = api.getCurrentUser();
  const triggerPdf = (reportType) => {
    const reportText = `
      =========================================
      OFFICIAL STUDENT ${reportType.toUpperCase()} REPORT
      =========================================
      Subject Name: ${user.name}
      Generated Time: ${new Date().toISOString()}
      Institution: Greenwood Institute Support Cell
      -----------------------------------------
      Report status verified. No critical compliance
      failures found. Subject marks average is stable.
      =========================================
    `;
    const blob = new Blob([reportText], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${reportType}_Report.txt`;
    link.click();
  };

  return (
    <div className="app-container">
      <Sidebar activeRole="STUDENT" />
      <main className="main-content" style={{ textAlign: 'left' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Report Download Center</h1>
        <div className="grid-cols-2">
          <div className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>Academic Performance Ledger</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Average marks and GPA history</p>
            </div>
            <button onClick={() => triggerPdf('Academic_Marks')} className="btn btn-primary btn-sm"><FileDown size={16} /> Download</button>
          </div>
          <div className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>Attendance Audit Sheets</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Subject attendance rates</p>
            </div>
            <button onClick={() => triggerPdf('Attendance_Logs')} className="btn btn-primary btn-sm"><FileDown size={16} /> Download</button>
          </div>
          <div className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>AI Predictor Risk Calculations</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Dropout probabilities and criteria</p>
            </div>
            <button onClick={() => triggerPdf('AI_Risk_Assessment')} className="btn btn-primary btn-sm"><FileDown size={16} /> Download</button>
          </div>
          <div className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4>Counselor Guidance Summary</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Advice logs and target checklist</p>
            </div>
            <button onClick={() => triggerPdf('Counseling_Recommendations')} className="btn btn-primary btn-sm"><FileDown size={16} /> Download</button>
          </div>
        </div>
      </main>
    </div>
  );
};

const FacultyNotificationsPage = () => (
  <div className="app-container">
    <Sidebar activeRole="FACULTY" />
    <main className="main-content">
      <div style={{ maxWidth: '750px', margin: '0 auto' }}>
        <NotificationCenter />
      </div>
    </main>
  </div>
);

const FacultyReportsPage = () => {
  const triggerCsv = (type) => {
    const csvContent = 'RollNo,Name,Department,RiskStatus,GuidanceDate\nCS202305,Rohan Gupta,CSE,SAFE,2026-07-09\nCS202312,Aarav Mehta,CSE,MEDIUM_RISK,2026-07-10\n';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Faculty_Cohort_${type}_Report.csv`;
    link.click();
  };

  return (
    <div className="app-container">
      <Sidebar activeRole="FACULTY" />
      <main className="main-content" style={{ textAlign: 'left' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Faculty Analytics Report Center</h1>
        <div className="grid-cols-3">
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4>Cohort Risk Analysis Report</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem 0' }}>Comprehensive risk classification spreadsheet.</p>
            <button onClick={() => triggerCsv('Risk')} className="btn btn-primary btn-sm" style={{ width: '100%' }}><FileDown size={16} /> Export CSV</button>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4>Attendance Shortage Sheet</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem 0' }}>Lists student profiles with attendance below 75%.</p>
            <button onClick={() => triggerCsv('Shortage')} className="btn btn-primary btn-sm" style={{ width: '100%' }}><FileDown size={16} /> Export CSV</button>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <h4>Counseling Progress Sheet</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem 0' }}>Summary of advisor notes and success rates.</p>
            <button onClick={() => triggerCsv('Counseling')} className="btn btn-primary btn-sm" style={{ width: '100%' }}><FileDown size={16} /> Export CSV</button>
          </div>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* General Landing & Auth */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/predict-guest" element={<AiPrediction guestMode={true} />} />

        {/* Secured Student Portal */}
        <Route path="/student" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/student/academics" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Academic />
          </ProtectedRoute>
        } />
        <Route path="/student/predict" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <AiPrediction />
          </ProtectedRoute>
        } />
        <Route path="/student/counseling" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Counseling />
          </ProtectedRoute>
        } />
        <Route path="/student/chatbot" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <ChatbotPage />
          </ProtectedRoute>
        } />
        <Route path="/student/notifications" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <StudentNotificationsPage />
          </ProtectedRoute>
        } />
        <Route path="/student/reports" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <StudentReportsPage />
          </ProtectedRoute>
        } />
        <Route path="/student/settings" element={
          <ProtectedRoute allowedRoles={['STUDENT']}>
            <Settings role="STUDENT" />
          </ProtectedRoute>
        } />

        {/* Secured Faculty Portal */}
        <Route path="/faculty" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <FacultyDashboard />
          </ProtectedRoute>
        } />
        <Route path="/faculty/students" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <FacultyDashboard />
          </ProtectedRoute>
        } />
        <Route path="/faculty/counseling" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <FacultyDashboard />
          </ProtectedRoute>
        } />
        <Route path="/faculty/notifications" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <FacultyNotificationsPage />
          </ProtectedRoute>
        } />
        <Route path="/faculty/reports" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <FacultyReportsPage />
          </ProtectedRoute>
        } />
        <Route path="/faculty/settings" element={
          <ProtectedRoute allowedRoles={['FACULTY']}>
            <Settings role="FACULTY" />
          </ProtectedRoute>
        } />

        {/* Secured Admin Portal */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/students" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/faculty" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/dataset" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <DatasetManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/models" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <DatasetManagement />
          </ProtectedRoute>
        } />
        <Route path="/admin/analytics" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Analytics />
          </ProtectedRoute>
        } />
        <Route path="/admin/settings" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Settings role="ADMIN" />
          </ProtectedRoute>
        } />

        {/* Catch-all Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
