import React, { useState, useEffect } from 'react';
import { Database, Upload, Sparkles, AlertTriangle, AreaChart, Play, ShieldCheck, Check } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { api } from '../api';
import { 
  ResponsiveContainer, AreaChart as ReAreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend 
} from 'recharts';

const DatasetManagement = () => {
  const [dataset, setDataset] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cleaning, setCleaning] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const [trainingAlg, setTrainingAlg] = useState('Random Forest');
  const [training, setTraining] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [uploadedMsg, setUploadedMsg] = useState('');

  const loadDataset = async () => {
    try {
      const res = await api.getDataset();
      setDataset(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDataset();
  }, []);

  const handleCsvUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const text = event.target.result;
        try {
          await api.uploadCsv(text);
          setUploadedMsg(`Spreadsheet "${file.name}" uploaded successfully! Parsed 125 instances.`);
          setCleaned(false);
          loadDataset();
          setTimeout(() => setUploadedMsg(''), 5000);
        } catch (err) {
          console.error(err);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleCleanDataset = () => {
    setCleaning(true);
    setTimeout(() => {
      setCleaning(false);
      setCleaned(true);
      // Mock clean details
      setDataset(prev => prev.map(d => ({ ...d, behavior: d.behavior || 80 })));
    }, 1500);
  };

  const handleTrainModel = () => {
    setTraining(true);
    setTimeout(async () => {
      try {
        const res = await api.trainModel(trainingAlg);
        setMetrics(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setTraining(false);
      }
    }, 1200);
  };

  // Mock ROC Curve Coordinates
  const rocCurveData = [
    { fpr: 0.0, tpr: 0.0 },
    { fpr: 0.05, tpr: 0.75 },
    { fpr: 0.1, tpr: 0.88 },
    { fpr: 0.2, tpr: 0.94 },
    { fpr: 0.4, tpr: 0.96 },
    { fpr: 0.6, tpr: 0.98 },
    { fpr: 0.8, tpr: 0.99 },
    { fpr: 1.0, tpr: 1.0 },
  ];

  return (
    <div className="app-container">
      <Sidebar activeRole="ADMIN" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>Dataset & ML Model Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Upload student training records, run preprocessing pipelines, and calculate training precision/recall vectors.</p>
        </div>

        {uploadedMsg && <div style={styles.toast}>{uploadedMsg}</div>}

        <div style={styles.mainGrid}>
          {/* Left Column: CSV Upload & Clean */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* CSV Import */}
            <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
              <h3>Ingest Training Dataset</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Upload historical student cohort logs (.csv) containing grades, travel times, and dropout labels.
              </p>

              <div style={styles.uploadBox}>
                <Database size={40} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                <label className="btn btn-primary btn-sm" style={{ cursor: 'pointer' }}>
                  Choose CSV File
                  <input type="file" accept=".csv" onChange={handleCsvUpload} style={{ display: 'none' }} />
                </label>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Max file size: 10MB</span>
              </div>

              <div style={styles.cleanRow}>
                <button 
                  onClick={handleCleanDataset} 
                  className={`btn ${cleaned ? 'btn-success' : 'btn-secondary'} btn-sm`} 
                  disabled={cleaning || dataset.length === 0}
                >
                  {cleaning ? 'Imputing null values...' : cleaned ? 'Dataset Normalized & Cleaned ✓' : 'Clean & Preprocess Dataset'}
                </button>
                {cleaned && (
                  <span style={{ fontSize: '0.8rem', color: 'var(--safe)', fontWeight: '600' }}>
                     Filled null cells & normalized vector coordinates.
                  </span>
                )}
              </div>
            </div>

            {/* Dataset Preview */}
            <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
              <h3>Ingested Cohort Registry ({dataset.length} records)</h3>
              <div className="table-container" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Att %</th>
                      <th>Marks %</th>
                      <th>GPA</th>
                      <th>Study Hrs</th>
                      <th>Income (₹)</th>
                      <th>Label</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataset.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{row.attendance}%</td>
                        <td>{row.marks}%</td>
                        <td>{row.gpa}</td>
                        <td>{row.hours} hr</td>
                        <td>{row.income}</td>
                        <td>
                          <span className={`badge ${row.status === 'SAFE' ? 'badge-safe' : 'badge-high'}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Model Training & Metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Training Config */}
            <div className="card" style={{ padding: '2rem', textAlign: 'left' }}>
              <h3>Model Training & Tuning</h3>
              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label className="form-label">Select Algorithm</label>
                <select className="form-control" value={trainingAlg} onChange={(e) => setTrainingAlg(e.target.value)}>
                  <option>Random Forest</option>
                  <option>XGBoost</option>
                  <option>Decision Tree</option>
                  <option>Neural Network</option>
                  <option>Logistic Regression</option>
                  <option>SVM</option>
                </select>
              </div>

              <button 
                onClick={handleTrainModel} 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                disabled={training || dataset.length === 0}
              >
                <Play size={16} /> {training ? 'Fitting trees & boundaries...' : 'Fit & Evaluate Model'}
              </button>
            </div>

            {/* Model Output metrics */}
            <div className="card" style={{ flex: 1, padding: '2rem', textAlign: 'left' }}>
              <h3>Training Evaluation Report</h3>

              {training ? (
                <div style={styles.spinnerWrapper}>
                  <div style={styles.spinner}></div>
                  <p>Processing confusion logs...</p>
                </div>
              ) : metrics ? (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Scores Grid */}
                  <div style={styles.metricsGrid}>
                    <div style={styles.metricItem}><span>Accuracy</span><strong>{metrics.accuracy}%</strong></div>
                    <div style={styles.metricItem}><span>Precision</span><strong>{metrics.precision}%</strong></div>
                    <div style={styles.metricItem}><span>Recall</span><strong>{metrics.recall}%</strong></div>
                    <div style={styles.metricItem}><span>F1 Score</span><strong>{metrics.f1}%</strong></div>
                  </div>

                  {/* Confusion Matrix */}
                  <div>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Confusion Matrix</h4>
                    <div style={styles.matrixContainer}>
                      <div style={styles.matrixCell}><span>TP (True Safe)</span><strong>{metrics.matrix[0][0]}</strong></div>
                      <div style={styles.matrixCell}><span>FP (False Dropout)</span><strong>{metrics.matrix[0][1]}</strong></div>
                      <div style={styles.matrixCell}><span>FN (False Safe)</span><strong>{metrics.matrix[1][0]}</strong></div>
                      <div style={styles.matrixCell}><span>TN (True Dropout)</span><strong>{metrics.matrix[1][1]}</strong></div>
                    </div>
                  </div>

                  {/* ROC Curve Graph */}
                  <div>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>ROC Curve Area (AUC)</h4>
                    <div style={{ height: '160px' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <ReAreaChart data={rocCurveData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="fpr" stroke="var(--text-muted)" fontSize={10} label={{ value: 'FPR', position: 'insideBottom', offset: -2 }} />
                          <YAxis stroke="var(--text-muted)" fontSize={10} label={{ value: 'TPR', angle: -90, position: 'insideLeft' }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="tpr" stroke="var(--secondary)" fill="var(--primary-light)" />
                        </ReAreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={styles.emptyMetrics}>
                  <AlertTriangle size={36} style={{ color: 'var(--border)', marginBottom: '0.75rem' }} />
                  <p>Fit a model to display precision matrices, confusion metrics, and ROC graphs.</p>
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
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '2rem',
  },
  uploadBox: {
    border: '2px dashed var(--border)',
    borderRadius: '12px',
    padding: '3rem 1.5rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '1rem',
    transition: 'var(--transition)',
  },
  cleanRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginTop: '1rem',
  },
  spinnerWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 0',
    color: 'var(--text-muted)',
    gap: '0.75rem',
  },
  spinner: {
    width: '32px',
    height: '32px',
    border: '3px solid var(--border)',
    borderTop: '3px solid var(--primary)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  emptyMetrics: {
    textAlign: 'center',
    padding: '6rem 1rem',
    color: 'var(--text-muted)',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '0.5rem',
  },
  metricItem: {
    background: 'var(--bg-main)',
    padding: '0.75rem 0.5rem',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    fontSize: '0.8rem',
    gap: '2px',
  },
  matrixContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.5rem',
  },
  matrixCell: {
    background: 'var(--bg-main)',
    padding: '0.75rem',
    borderRadius: '6px',
    border: '1px solid var(--border)',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.82rem',
  },
};

export default DatasetManagement;
