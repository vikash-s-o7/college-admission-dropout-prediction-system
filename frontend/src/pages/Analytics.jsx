import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Sidebar from '../components/Sidebar';

const Analytics = () => {
  // Mock Multi-dimensional Analytics Data
  const deptRiskData = [
    { name: 'Computer Science', lowRisk: 25, medRisk: 4, highRisk: 1 },
    { name: 'Electronics', lowRisk: 18, medRisk: 3, highRisk: 3 },
    { name: 'Mechanical', lowRisk: 15, medRisk: 2, highRisk: 0 },
    { name: 'Information Tech', lowRisk: 20, medRisk: 5, highRisk: 1 },
  ];

  const attendanceRiskData = [
    { range: '90-100%', count: 42, dropoutPercent: 2 },
    { range: '80-89%', count: 28, dropoutPercent: 8 },
    { range: '70-79%', count: 18, dropoutPercent: 24 },
    { range: '60-69%', count: 10, dropoutPercent: 58 },
    { range: 'Below 60%', count: 6, dropoutPercent: 88 },
  ];

  const sgpaDistributionData = [
    { range: '9.0 - 10.0', students: 12 },
    { range: '8.0 - 8.9', students: 25 },
    { range: '7.0 - 7.9', students: 34 },
    { range: '6.0 - 6.9', students: 18 },
    { range: '5.0 - 5.9', students: 9 },
    { range: 'Below 5.0', students: 4 },
  ];

  const dropoutTrendData = [
    { year: '2022', dropoutRate: 14.5 },
    { year: '2023', dropoutRate: 12.2 },
    { year: '2024', dropoutRate: 9.8 },
    { year: '2025', dropoutRate: 6.5 }, // Dropout reduced since introducing counseling system!
    { year: '2026', dropoutRate: 4.2 },
  ];

  const genderRatioData = [
    { name: 'Male', value: 58, color: 'var(--primary)' },
    { name: 'Female', value: 42, color: 'var(--secondary)' },
  ];

  return (
    <div className="app-container">
      <Sidebar activeRole="ADMIN" />

      <main className="main-content">
        <div style={styles.header}>
          <h1 style={{ fontSize: '2rem' }}>System-Wide Performance Analytics</h1>
          <p style={{ color: 'var(--text-muted)' }}>Visualize cross-department risk metrics, student score distributions, and historical dropout rates.</p>
        </div>

        {/* Charts Grid */}
        <div className="grid-cols-2" style={{ marginBottom: '2rem' }}>
          
          {/* Chart 1: Department-wise Risk stacked */}
          <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <h3>Departmental Risk Class Distribution</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>Stacking risk levels across active programs.</p>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptRiskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                  <Legend />
                  <Bar dataKey="lowRisk" stackId="a" fill="var(--safe)" name="Safe" />
                  <Bar dataKey="medRisk" stackId="a" fill="var(--medium)" name="Medium Risk" />
                  <Bar dataKey="highRisk" stackId="a" fill="var(--high)" name="High Risk" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Attendance Correlation */}
          <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <h3>Attendance vs. Dropout Correlation</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>Showing probability of dropout relative to attendance brackets.</p>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceRiskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="range" stroke="var(--text-muted)" fontSize={11} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                  <Legend />
                  <Bar dataKey="count" fill="var(--primary-light)" name="Student Count" />
                  <Bar dataKey="dropoutPercent" fill="var(--high)" name="Dropout Probability (%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Marks Distribution */}
          <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <h3>Grades & GPA Distribution Array</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>Overall count of students sorted by GPA bands.</p>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sgpaDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="range" stroke="var(--text-muted)" fontSize={11} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                  <Bar dataKey="students" fill="var(--secondary)" radius={[4, 4, 0, 0]} name="Students" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 4: Historical Dropout Rates */}
          <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <h3>Historical Campus Dropout Trend (%)</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>Demonstrating positive impact of early prediction and counseling.</p>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dropoutTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="year" stroke="var(--text-muted)" fontSize={12} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }} />
                  <Line type="monotone" dataKey="dropoutRate" stroke="var(--primary)" strokeWidth={4} activeDot={{ r: 8 }} name="Dropout Rate %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 5: Demographics Gender Ratio */}
          <div className="card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <h3>Cohort Demographics: Gender Ratio</h3>
            <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={genderRatioData} 
                    cx="50%" cy="50%" 
                    innerRadius={50} outerRadius={75} 
                    paddingAngle={3} dataKey="value"
                  >
                    {genderRatioData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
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
  }
};

export default Analytics;
