import React, { useState, useEffect } from 'react';
import { Brain, Cpu, Play, CheckCircle, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { api } from '../api';

const AiPrediction = ({ guestMode = false }) => {
  const user = api.getCurrentUser();
  const [model, setModel] = useState('Random Forest');
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(null);
  
  // Predictor Parameters
  const [params, setParams] = useState({
    attendance: 80,
    internalMarks: 70,
    semGpa: 7.0,
    assignmentScore: 75,
    behavior: 80,
    feeStatus: 'Paid',
    health: 'Good',
    participation: 'Medium',
    familyIncome: 450000,
    travelDistance: 5,
    studyHours: 4,
    placementInterest: 'Yes',
  });

  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!guestMode && user) {
      const fetchStudent = async () => {
        try {
          const res = await api.getStudents();
          const s = res.data.find(stud => stud.email.toLowerCase() === user.email.toLowerCase());
          if (s) {
            setStudent(s);
            // Autofill sliders from student database profile
            setParams({
              attendance: s.attendance,
              internalMarks: s.internalMarks,
              semGpa: s.semGpa,
              assignmentScore: s.assignmentScore,
              behavior: s.behavior,
              feeStatus: s.feeStatus,
              health: s.health,
              participation: s.participation,
              familyIncome: s.familyIncome,
              travelDistance: s.travelDistance,
              studyHours: s.studyHours,
              placementInterest: s.placementInterest,
            });
          }
        } catch (err) {
          console.error(err);
        }
      };
      fetchStudent();
    }
  }, [guestMode]);

  const handleSliderChange = (name, value) => {
    setParams(prev => ({ ...prev, [name]: value }));
  };

  const runPrediction = async () => {
    setLoading(true);
    // Simulate model training delay
    setTimeout(async () => {
      try {
        const studentId = student?.id || '3'; // default student if guest
        const res = await api.predictDropout(studentId, params);
        setResult(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  const getCategoryColor = (cat) => {
    if (cat === 'SAFE') return 'var(--safe)';
    if (cat === 'MEDIUM_RISK') return 'var(--medium)';
    return 'var(--high)';
  };

  const getCategoryBadge = (cat) => {
    if (cat === 'SAFE') return <span className="badge badge-safe">SAFE STUDENT</span>;
    if (cat === 'MEDIUM_RISK') return <span className="badge badge-medium">MEDIUM RISK</span>;
    return <span className="badge badge-high">HIGH RISK STUDENT</span>;
  };

  const content = (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Brain size={32} style={{ color: 'var(--primary)' }} />
          <div>
            <h1 style={{ fontSize: '2rem', margin: 0 }}>AI Dropout Prediction</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Adjust parameters to forecast academic dropout probabilities and view remediation suggestions.</p>
          </div>
        </div>
      </div>

      <div style={styles.mainGrid}>
        {/* Sliders Input Panel */}
        <div className="card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem', textAlign: 'left' }}>
            Predictor Input Parameters
          </h3>

          <div style={styles.formGrid}>
            {/* Attendance Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Class Attendance: <strong>{params.attendance}%</strong></span>
              </div>
              <input 
                type="range" min="10" max="100" 
                value={params.attendance} 
                onChange={(e) => handleSliderChange('attendance', Number(e.target.value))} 
                style={styles.slider} 
              />
              <span style={styles.sliderLabel}>Low attendance is the highest predictor of dropout.</span>
            </div>

            {/* Internal Marks Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Internal Marks Score: <strong>{params.internalMarks}%</strong></span>
              </div>
              <input 
                type="range" min="10" max="100" 
                value={params.internalMarks} 
                onChange={(e) => handleSliderChange('internalMarks', Number(e.target.value))} 
                style={styles.slider} 
              />
              <span style={styles.sliderLabel}>Average internal exam percentages.</span>
            </div>

            {/* GPA Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Semester GPA: <strong>{params.semGpa} CGPA</strong></span>
              </div>
              <input 
                type="range" min="0" max="10" step="0.1"
                value={params.semGpa} 
                onChange={(e) => handleSliderChange('semGpa', Number(e.target.value))} 
                style={styles.slider} 
              />
              <span style={styles.sliderLabel}>Cumulative Semester Grades.</span>
            </div>

            {/* Study Hours Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Daily Study Hours: <strong>{params.studyHours} Hrs</strong></span>
              </div>
              <input 
                type="range" min="0" max="12" 
                value={params.studyHours} 
                onChange={(e) => handleSliderChange('studyHours', Number(e.target.value))} 
                style={styles.slider} 
              />
              <span style={styles.sliderLabel}>Self study hours excluding class attendance.</span>
            </div>

            {/* Assignment Score Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Assignment Score: <strong>{params.assignmentScore}%</strong></span>
              </div>
              <input 
                type="range" min="10" max="100" 
                value={params.assignmentScore} 
                onChange={(e) => handleSliderChange('assignmentScore', Number(e.target.value))} 
                style={styles.slider} 
              />
            </div>

            {/* Behavior Score Slider */}
            <div style={styles.sliderGroup}>
              <div style={styles.sliderHeader}>
                <span>Class Behavior Score: <strong>{params.behavior}/100</strong></span>
              </div>
              <input 
                type="range" min="10" max="100" 
                value={params.behavior} 
                onChange={(e) => handleSliderChange('behavior', Number(e.target.value))} 
                style={styles.slider} 
              />
            </div>
          </div>

          <div style={styles.selectGrid}>
            <div className="form-group">
              <label className="form-label">Fee Payment Status</label>
              <select className="form-control" value={params.feeStatus} onChange={(e) => handleSliderChange('feeStatus', e.target.value)}>
                <option>Paid</option>
                <option>Unpaid</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Family Income (Annual)</label>
              <select className="form-control" value={params.familyIncome} onChange={(e) => handleSliderChange('familyIncome', Number(e.target.value))}>
                <option value={150000}>Below ₹2,00,000</option>
                <option value={350000}>₹2,00,000 - ₹5,00,000</option>
                <option value={750000}>Above ₹5,00,000</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Travel Distance (KM)</label>
              <select className="form-control" value={params.travelDistance} onChange={(e) => handleSliderChange('travelDistance', Number(e.target.value))}>
                <option value={2}>Less than 5 KM</option>
                <option value={8}>5 - 10 KM</option>
                <option value={15}>Above 10 KM</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Active Participation</label>
              <select className="form-control" value={params.participation} onChange={(e) => handleSliderChange('participation', e.target.value)}>
                <option>Active</option>
                <option>Medium</option>
                <option>Low</option>
                <option>None</option>
              </select>
            </div>
          </div>

          <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', margin: '1.5rem 0 1rem 0', textAlign: 'left' }}>
            Machine Learning Core Configuration
          </h3>
          
          <div style={styles.modelSelector}>
            {['Random Forest', 'Decision Tree', 'XGBoost', 'Neural Network'].map((m) => (
              <button 
                key={m}
                onClick={() => setModel(m)}
                style={{
                  ...styles.modelBtn,
                  background: model === m ? 'var(--primary)' : 'var(--bg-main)',
                  color: model === m ? 'white' : 'var(--text-main)',
                }}
              >
                <Cpu size={14} /> {m}
              </button>
            ))}
          </div>

          <button onClick={runPrediction} className="btn btn-primary" style={{ width: '100%', padding: '0.9rem', marginTop: '1.5rem' }}>
            <Play size={16} /> Run AI Prediction Analysis
          </button>
        </div>

        {/* Prediction Outputs Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ flex: 1, padding: '2rem', textAlign: 'left' }}>
            <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
              Prediction Dashboard Results
            </h3>

            {loading ? (
              <div style={styles.resultLoading}>
                <div style={styles.spinner}></div>
                <h4>AI Model Processing...</h4>
                <p>Ingesting matrices and computing risk categorization weights.</p>
              </div>
            ) : result ? (
              <div className="animate-fade-in" style={styles.resultContainer}>
                {/* Risk Gauge Bar */}
                <div style={styles.gaugeHeader}>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>CLASSIFIED STATUS</span>
                    <div style={{ marginTop: '0.2rem' }}>{getCategoryBadge(result.riskCategory)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>RISK SCORE</span>
                    <h2 style={{ fontSize: '2.2rem', color: getCategoryColor(result.riskCategory), lineHeight: 1 }}>
                      {result.riskScore}%
                    </h2>
                  </div>
                </div>

                <div style={styles.meterContainer}>
                  <div style={{ 
                    ...styles.meterBar, 
                    width: `${result.riskScore}%`,
                    background: getCategoryColor(result.riskCategory)
                  }}></div>
                </div>

                <div style={styles.confSection}>
                  <Sparkles size={16} style={{ color: 'var(--secondary)' }} />
                  <span>Model Confidence Score: <strong>{result.confidenceScore}%</strong></span>
                </div>

                <div style={styles.resultCardItem}>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>Reasons for Prediction Model Output</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5' }}>{result.reasons}</p>
                </div>

                <div style={{ ...styles.resultCardItem, borderLeft: '4px solid var(--safe)' }}>
                  <h4 style={{ color: 'var(--safe)', marginBottom: '0.5rem' }}>Personalized Counseling & Remedial Suggestions</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5' }}>{result.suggestion}</p>
                </div>
              </div>
            ) : (
              <div style={styles.emptyResult}>
                <Brain size={48} style={{ color: 'var(--border)', marginBottom: '1rem' }} />
                <h4>Prediction Idle</h4>
                <p style={{ fontSize: '0.88rem' }}>Set parameters and click "Run AI Prediction Analysis" above to verify student retention safety.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (guestMode) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2rem 1.5rem' }}>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar activeRole="STUDENT" />
      <main className="main-content">
        {content}
      </main>
    </div>
  );
};

const styles = {
  container: {
    width: '100%',
  },
  header: {
    textAlign: 'left',
    marginBottom: '2rem',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '2rem',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem',
    textAlign: 'left',
  },
  sliderGroup: {
    marginBottom: '1rem',
  },
  sliderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
    fontWeight: '500',
    marginBottom: '0.5rem',
  },
  slider: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    background: 'var(--border)',
    outline: 'none',
    cursor: 'pointer',
  },
  sliderLabel: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    display: 'block',
    marginTop: '0.25rem',
  },
  selectGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  modelSelector: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  modelBtn: {
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '0.5rem 1rem',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'var(--transition)',
  },
  resultLoading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '5rem 0',
    textAlign: 'center',
    color: 'var(--text-muted)',
    gap: '1rem',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid var(--border)',
    borderTop: '4px solid var(--primary)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  emptyResult: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8rem 2rem',
    textAlign: 'center',
    color: 'var(--text-muted)',
  },
  resultContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  gaugeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meterContainer: {
    background: 'var(--border)',
    height: '10px',
    borderRadius: '5px',
    overflow: 'hidden',
  },
  meterBar: {
    height: '100%',
    borderRadius: '5px',
    transition: 'width 0.4s ease-out',
  },
  confSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.88rem',
    background: 'var(--bg-main)',
    padding: '0.5rem 0.75rem',
    borderRadius: '6px',
    fontWeight: '500',
  },
  resultCardItem: {
    background: 'var(--bg-main)',
    padding: '1.25rem',
    borderRadius: '8px',
    border: '1px solid var(--border)',
  }
};

export default AiPrediction;
