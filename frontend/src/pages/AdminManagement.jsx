import React, { useState, useEffect } from 'react';
import { 
  Users, UserPlus, GraduationCap, Edit3, Trash2, Search, 
  Upload, Download, FileSpreadsheet, Plus, HelpCircle, Save,
  CheckCircle2, Building 
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';

const AdminManagement = () => {
  const [activeTab, setActiveTab] = useState('STUDENTS');
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filtering
  const [search, setSearch] = useState('');

  // Modals for CRUD
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showFacultyModal, setShowFacultyModal] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [currentFaculty, setCurrentFaculty] = useState(null);

  // Student Form Fields
  const [studentForm, setStudentForm] = useState({
    name: '', rollNo: '', department: 'Computer Science', year: '1st',
    semester: '1st', email: '', phone: '', parentName: '', parentPhone: '',
    address: '', attendance: 85, internalMarks: 75, semGpa: 7.2,
    assignmentScore: 80, behavior: 80, feeStatus: 'Paid'
  });

  // Faculty Form Fields
  const [facultyForm, setFacultyForm] = useState({
    name: '', email: '', department: 'Computer Science'
  });

  // Academic Schema State
  const [departments, setDepartments] = useState([
    { id: 1, name: 'Computer Science', code: 'CS' },
    { id: 2, name: 'Electronics', code: 'EC' },
    { id: 3, name: 'Mechanical', code: 'ME' },
    { id: 4, name: 'Information Technology', code: 'IT' }
  ]);
  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptCode, setNewDeptCode] = useState('');

  const [notification, setNotification] = useState('');

  const loadAllData = async () => {
    try {
      const studRes = await api.getStudents();
      setStudents(studRes.data);

      const facRes = await api.getFaculty();
      setFaculty(facRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const triggerToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  // STUDENT ACTIONS
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = currentStudent ? { ...currentStudent, ...studentForm } : { ...studentForm };
      await api.saveStudent(payload);
      triggerToast(currentStudent ? 'Student profile updated!' : 'New student registered successfully.');
      setShowStudentModal(false);
      setCurrentStudent(null);
      loadAllData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditStudent = (stud) => {
    setCurrentStudent(stud);
    setStudentForm(stud);
    setShowStudentModal(true);
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to remove this student record?')) {
      try {
        await api.deleteStudent(id);
        triggerToast('Student record deleted.');
        loadAllData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // FACULTY ACTIONS
  const handleFacultySubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = currentFaculty ? { ...currentFaculty, ...facultyForm } : { ...facultyForm };
      await api.saveFaculty(payload);
      triggerToast(currentFaculty ? 'Faculty profile updated!' : 'New faculty member registered.');
      setShowFacultyModal(false);
      setCurrentFaculty(null);
      loadAllData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditFaculty = (fac) => {
    setCurrentFaculty(fac);
    setFacultyForm(fac);
    setShowFacultyModal(true);
  };

  const handleDeleteFaculty = async (id) => {
    if (window.confirm('Remove this faculty member?')) {
      try {
        await api.deleteFaculty(id);
        triggerToast('Faculty record removed.');
        loadAllData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // DEPT ACTIONS
  const handleAddDept = (e) => {
    e.preventDefault();
    if (newDeptName && newDeptCode) {
      const newD = {
        id: departments.length + 1,
        name: newDeptName,
        code: newDeptCode.toUpperCase()
      };
      setDepartments([...departments, newD]);
      setNewDeptName('');
      setNewDeptCode('');
      triggerToast('Department schema added successfully.');
    }
  };

  // EXCEL / CSV ACTIONS
  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Simulate bulk parsing of student spreadsheets
      triggerToast(`Successfully ingested spreadsheet "${file.name}". Ingested 12 new student profiles.`);
    }
  };

  const handleExportCsv = () => {
    // Generate CSV mockup download
    const headers = 'RollNo,Name,Department,Year,Semester,Attendance,GPA,RiskStatus\n';
    const rows = students.map(s => `${s.rollNo},${s.name},${s.department},${s.year},${s.semester},${s.attendance},${s.semGpa},${s.riskCategory}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Student_Dropout_Registry_Export.csv`;
    link.click();
  };

  // Filter lists
  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase()));
  const filteredFaculty = faculty.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app-container">
      <Sidebar activeRole="ADMIN" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Administrative Management Console</h1>
          <p style={{ color: 'var(--text-muted)' }}>Configure active profiles, departments, curriculum streams, and data export schedules.</p>
        </div>

        {notification && (
          <div style={styles.toast} className="animate-fade-in">
            <CheckCircle2 size={16} /> {notification}
          </div>
        )}

        {/* Tab Selection */}
        <div style={styles.tabContainer}>
          <button onClick={() => { setActiveTab('STUDENTS'); setSearch(''); }} style={{...styles.tabBtn, borderBottom: activeTab === 'STUDENTS' ? '3px solid var(--primary)' : '3px solid transparent', color: activeTab === 'STUDENTS' ? 'var(--primary)' : 'var(--text-muted)'}}>
            <GraduationCap size={16} /> Manage Students
          </button>
          <button onClick={() => { setActiveTab('FACULTY'); setSearch(''); }} style={{...styles.tabBtn, borderBottom: activeTab === 'FACULTY' ? '3px solid var(--primary)' : '3px solid transparent', color: activeTab === 'FACULTY' ? 'var(--primary)' : 'var(--text-muted)'}}>
            <Users size={16} /> Manage Faculty
          </button>
          <button onClick={() => { setActiveTab('SCHEMA'); setSearch(''); }} style={{...styles.tabBtn, borderBottom: activeTab === 'SCHEMA' ? '3px solid var(--primary)' : '3px solid transparent', color: activeTab === 'SCHEMA' ? 'var(--primary)' : 'var(--text-muted)'}}>
            <Building size={16} /> Academic Schema
          </button>
        </div>

        {/* Dynamic Controls Row */}
        {activeTab !== 'SCHEMA' && (
          <div style={styles.controlsRow}>
            <div style={styles.searchWrapper}>
              <Search size={18} style={styles.searchIcon} />
              <input 
                type="text" 
                className="form-control" 
                style={{ paddingLeft: '2.5rem' }} 
                placeholder={`Search active ${activeTab.toLowerCase()}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {activeTab === 'STUDENTS' ? (
              <div style={styles.actionBtns}>
                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={14} /> Import Excel
                  <input type="file" accept=".xlsx,.xls,.csv" onChange={handleImportExcel} style={{ display: 'none' }} />
                </label>
                <button onClick={handleExportCsv} className="btn btn-secondary btn-sm">
                  <Download size={14} /> Export CSV
                </button>
                <button onClick={() => { setCurrentStudent(null); setShowStudentModal(true); }} className="btn btn-primary btn-sm">
                  <Plus size={14} /> Add Student
                </button>
              </div>
            ) : (
              <button onClick={() => { setCurrentFaculty(null); setShowFacultyModal(true); }} className="btn btn-primary btn-sm">
                <Plus size={14} /> Add Faculty
              </button>
            )}
          </div>
        )}

        {/* Tab 1: STUDENTS */}
        {activeTab === 'STUDENTS' && (
          <div className="card" style={{ padding: '1rem' }}>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Email</th>
                    <th>Year/Semester</th>
                    <th>Parent Phone</th>
                    <th>Risk Class</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.rollNo}</strong></td>
                      <td>{s.name}</td>
                      <td>{s.department}</td>
                      <td>{s.email}</td>
                      <td>{s.year} / {s.semester}</td>
                      <td>{s.parentPhone || 'N/A'}</td>
                      <td>
                        <span className={`badge ${s.riskCategory === 'SAFE' ? 'badge-safe' : s.riskCategory === 'MEDIUM_RISK' ? 'badge-medium' : 'badge-high'}`}>
                          {s.riskCategory}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button onClick={() => handleEditStudent(s)} className="btn btn-secondary btn-sm" title="Edit Student">
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => handleDeleteStudent(s.id)} className="btn btn-danger btn-sm" title="Delete Student">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: FACULTY */}
        {activeTab === 'FACULTY' && (
          <div className="card" style={{ padding: '1rem' }}>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Faculty Name</th>
                    <th>Department</th>
                    <th>Contact Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFaculty.map((f) => (
                    <tr key={f.id}>
                      <td><strong>{f.name}</strong></td>
                      <td>{f.department}</td>
                      <td>{f.email}</td>
                      <td><span className="badge badge-safe">ACTIVE</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button onClick={() => handleEditFaculty(f)} className="btn btn-secondary btn-sm" title="Edit Faculty">
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => handleDeleteFaculty(f.id)} className="btn btn-danger btn-sm" title="Delete Faculty">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: ACADEMIC SCHEMA */}
        {activeTab === 'SCHEMA' && (
          <div className="grid-cols-2">
            {/* Departments Card */}
            <div className="card" style={{ padding: '1.5rem', textAlign: 'left' }}>
              <h3>Manage Departments</h3>
              <form onSubmit={handleAddDept} style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0' }}>
                <input 
                  type="text" placeholder="Dept Name (e.g. Civil Engineering)" className="form-control" required
                  value={newDeptName} onChange={(e) => setNewDeptName(e.target.value)}
                />
                <input 
                  type="text" placeholder="Code (CE)" className="form-control" style={{ width: '100px' }} required
                  value={newDeptCode} onChange={(e) => setNewDeptCode(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem' }}>
                  <Plus size={16} /> Add
                </button>
              </form>

              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Dept Code</th>
                      <th>Department Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departments.map((d) => (
                      <tr key={d.id}>
                        <td><strong>{d.code}</strong></td>
                        <td>{d.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Courses / Subjects Metadata lists */}
            <div className="card" style={{ padding: '1.5rem', textAlign: 'left' }}>
              <h3>Curriculum Streams & Semesters</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Active courses and mapped core semesters.</p>
              
              <div style={styles.schemaList}>
                <div style={styles.schemaItem}>
                  <div>
                    <strong>Bachelor of Technology (B.Tech)</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Computer Science & Engineering</span>
                  </div>
                  <span className="badge badge-safe">8 Semesters</span>
                </div>
                <div style={styles.schemaItem}>
                  <div>
                    <strong>Bachelor of Technology (B.Tech)</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Electronics & Communication</span>
                  </div>
                  <span className="badge badge-safe">8 Semesters</span>
                </div>
                <div style={styles.schemaItem}>
                  <div>
                    <strong>Master of Computer Applications (MCA)</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Postgraduate IT Department</span>
                  </div>
                  <span className="badge badge-safe">4 Semesters</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add/Edit Student Modal */}
        {showStudentModal && (
          <div style={styles.modalOverlay}>
            <div className="card" style={styles.modalCard}>
              <h3 style={{ marginBottom: '1rem' }}>{currentStudent ? 'Modify Student Profile' : 'Add New Student Record'}</h3>
              
              <form onSubmit={handleStudentSubmit} style={styles.modalForm}>
                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" className="form-control" required
                      value={studentForm.name} onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Roll Number</label>
                    <input 
                      type="text" className="form-control" required placeholder="CS202305"
                      value={studentForm.rollNo} onChange={(e) => setStudentForm({ ...studentForm, rollNo: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid-cols-2">
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" className="form-control" required
                      value={studentForm.email} onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Department</label>
                    <select className="form-control" value={studentForm.department} onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })}>
                      <option>Computer Science</option>
                      <option>Electronics</option>
                      <option>Mechanical</option>
                      <option>Information Technology</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Year</label>
                    <select className="form-control" value={studentForm.year} onChange={(e) => setStudentForm({ ...studentForm, year: e.target.value })}>
                      <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Semester</label>
                    <select className="form-control" value={studentForm.semester} onChange={(e) => setStudentForm({ ...studentForm, semester: e.target.value })}>
                      <option>1st</option><option>2nd</option><option>3rd</option><option>4th</option>
                      <option>5th</option><option>6th</option><option>7th</option><option>8th</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Attendance %</label>
                    <input 
                      type="number" className="form-control" required min="0" max="100"
                      value={studentForm.attendance} onChange={(e) => setStudentForm({ ...studentForm, attendance: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div style={styles.modalBtns}>
                  <button type="button" onClick={() => { setShowStudentModal(false); setCurrentStudent(null); }} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Save size={14} /> Save Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add/Edit Faculty Modal */}
        {showFacultyModal && (
          <div style={styles.modalOverlay}>
            <div className="card" style={styles.modalCard}>
              <h3 style={{ marginBottom: '1rem' }}>{currentFaculty ? 'Modify Faculty Record' : 'Register Faculty Advisor'}</h3>

              <form onSubmit={handleFacultySubmit}>
                <div className="form-group">
                  <label className="form-label">Faculty Full Name</label>
                  <input 
                    type="text" className="form-control" required
                    value={facultyForm.name} onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Email</label>
                  <input 
                    type="email" className="form-control" required
                    value={facultyForm.email} onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Department Stream</label>
                  <select className="form-control" value={facultyForm.department} onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })}>
                    <option>Computer Science</option>
                    <option>Electronics</option>
                    <option>Mechanical</option>
                    <option>Information Technology</option>
                  </select>
                </div>

                <div style={styles.modalBtns}>
                  <button type="button" onClick={() => { setShowFacultyModal(false); setCurrentFaculty(null); }} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Save size={14} /> Save Faculty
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
  tabContainer: {
    display: 'flex',
    borderBottom: '1px solid var(--border)',
    marginBottom: '1.5rem',
    gap: '1.5rem',
  },
  tabBtn: {
    background: 'transparent',
    border: 'none',
    padding: '0.85rem 0.5rem',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'var(--transition)',
  },
  controlsRow: {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '1.5rem',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  searchWrapper: {
    position: 'relative',
    flex: 1,
    minWidth: '280px',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
  },
  actionBtns: {
    display: 'flex',
    gap: '0.5rem',
  },
  schemaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginTop: '1rem',
  },
  schemaItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    background: 'var(--bg-main)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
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
    maxWidth: '550px',
    padding: '2rem',
    boxShadow: 'var(--shadow-lg)',
    textAlign: 'left',
  },
  modalForm: {
    display: 'flex',
    flexDirection: 'column',
  },
  modalBtns: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
    marginTop: '1rem',
  }
};

export default AdminManagement;
