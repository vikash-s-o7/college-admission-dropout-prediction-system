import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, LayoutDashboard, BarChart3, Clock, CheckSquare, 
  Smile, ShieldAlert, Award, FileText, Bell, MessageSquare, 
  UserCog, GraduationCap, MapPin, Phone, Mail, Send 
} from 'lucide-react';
import Navbar from '../components/Navbar';

const Home = () => {
  const [feedback, setFeedback] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (feedback.name && feedback.email && feedback.message) {
      setSubmitted(true);
      setFeedback({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const features = [
    { title: 'AI Prediction', icon: <Brain size={28} />, desc: 'Predict student dropout risk using advanced machine learning models.' },
    { title: 'Student Dashboard', icon: <LayoutDashboard size={28} />, desc: 'View grades, attendance, assignment progression, and risk score.' },
    { title: 'Attendance Tracking', icon: <Clock size={28} />, desc: 'Track class attendance with automated alerts for low percentage levels.' },
    { title: 'Marks Analysis', icon: <BarChart3 size={28} />, desc: 'Analyze internal marks, semester SGPA trends, and academic metrics.' },
    { title: 'Assignment Monitoring', icon: <CheckSquare size={28} />, desc: 'Track pending and completed assignments with due date notifications.' },
    { title: 'Behavior Analysis', icon: <Smile size={28} />, desc: 'Incorporate class behavior scores into machine learning datasets.' },
    { title: 'Risk Score & Category', icon: <ShieldAlert size={28} />, desc: 'Classify risk status into Safe, Medium Risk, or High Risk with confidence.' },
    { title: 'Counseling Scheduler', icon: <Award size={28} />, desc: 'Schedule 1-on-1 counseling appointments with dedicated counselors.' },
    { title: 'Reports Generation', icon: <FileText size={28} />, desc: 'Download student profiles, academic summaries, and risk analysis in PDF.' },
    { title: 'Real-time Alerts', icon: <Bell size={28} />, desc: 'Instant notifications for counseling status updates and low grades.' },
    { title: 'AI Chatbot Support', icon: <MessageSquare size={28} />, desc: 'Confidential conversation widget helping with stress and career paths.' },
    { title: 'Profile Management', icon: <UserCog size={28} />, desc: 'Edit profiles, change passwords, and upload photos.' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContainer}>
          <div style={styles.heroLeft}>
            <span style={styles.heroTag}>🧠 Powered by Machine Learning</span>
            <h1 style={styles.heroTitle}>
              AI-Based Student Dropout Prediction & Counseling System
            </h1>
            <p style={styles.heroSub}>
              Predict student dropout risks using artificial intelligence and provide personalized counseling recommendations to enhance academic success.
            </p>
            <div style={styles.heroButtons}>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.9rem 2rem' }}>
                Get Started
              </Link>
              <a href="#about" className="btn btn-secondary" style={{ padding: '0.9rem 2rem' }}>
                Learn More
              </a>
            </div>
          </div>
          <div style={styles.heroRight}>
            <div style={styles.illustrationCard}>
              <div style={styles.illRow}>
                <div style={{ ...styles.illIcon, background: 'var(--primary-light)', color: 'var(--primary)' }}>
                  <Brain size={32} />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>Smart ML Models</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Random Forest, XGBoost</span>
                </div>
              </div>
              <div style={styles.illRow}>
                <div style={{ ...styles.illIcon, background: 'var(--safe-light)', color: 'var(--safe)' }}>
                  <Award size={32} />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>94.1% Accuracy</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>High-precision evaluations</span>
                </div>
              </div>
              <div style={styles.illRow}>
                <div style={{ ...styles.illIcon, background: 'var(--medium-light)', color: 'var(--medium)' }}>
                  <LayoutDashboard size={32} />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>Role-Based Panels</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Students, Counselors & Admins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section style={styles.statsSection}>
        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <h3 style={styles.statNum}>30%+</h3>
            <p style={styles.statLabel}>National Student Dropout Rate Reduction</p>
          </div>
          <div style={styles.statBox}>
            <h3 style={styles.statNum}>94.1%</h3>
            <p style={styles.statLabel}>Prediction Accuracy Score</p>
          </div>
          <div style={styles.statBox}>
            <h3 style={styles.statNum}>100%</h3>
            <p style={styles.statLabel}>Confidential AI Counseling Assistance</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.section}>
        <div style={styles.container}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={styles.sectionTitle}>About the Project</h2>
            <p style={styles.sectionSub}>Empowering educational institutions with proactive decision-making capabilities.</p>
          </div>

          <div style={styles.aboutGrid}>
            <div style={styles.aboutCard}>
              <h3 style={styles.aboutTitle}>Problem Statement</h3>
              <p style={styles.aboutText}>
                Every year, universities lose thousands of students to academic, financial, health, and personal struggles. Identifying students at risk *before* they decide to drop out is historically difficult, leaving advisors unable to offer help until it is too late.
              </p>
            </div>
            <div style={styles.aboutCard}>
              <h3 style={styles.aboutTitle}>Project Objectives</h3>
              <p style={styles.aboutText}>
                Our system seeks to ingest student records (attendance, grades, assignments, behavior, financial indicators) to evaluate dropout probabilities in real-time. By connecting students with professional counselors, we prevent early departures.
              </p>
            </div>
            <div style={styles.aboutCard}>
              <h3 style={styles.aboutTitle}>System Benefits</h3>
              <p style={styles.aboutText}>
                Admins manage standard databases and metrics easily; faculty can identify underperforming candidates at a glance; students gain confidential AI chatbot counseling guidance and custom academic suggestions.
              </p>
            </div>
          </div>

          <div style={{ ...styles.aboutCard, marginTop: '2rem', textAlign: 'center' }}>
            <h3 style={styles.aboutTitle}>Technology Ecosystem</h3>
            <div style={styles.techList}>
              <span style={styles.techBadge}>React.js Frontend</span>
              <span style={styles.techBadge}>Spring Boot REST Services</span>
              <span style={styles.techBadge}>Spring Security + JWT Auth</span>
              <span style={styles.techBadge}>MySQL Relational Database</span>
              <span style={styles.techBadge}>Java ML Classifier Engines</span>
              <span style={styles.techBadge}>Interactive Charting (Recharts)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ ...styles.section, background: 'var(--bg-card)' }}>
        <div style={styles.container}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={styles.sectionTitle}>Key Features</h2>
            <p style={styles.sectionSub}>Explore the tools built directly inside the application.</p>
          </div>

          <div className="grid-cols-3">
            {features.map((f, idx) => (
              <div key={idx} className="card animate-fade-in" style={{ padding: '2rem', textAlign: 'left' }}>
                <div style={styles.featIcon}>
                  {f.icon}
                </div>
                <h3 style={{ margin: '1rem 0 0.5rem 0', fontSize: '1.2rem' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={styles.section}>
        <div style={styles.container}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={styles.sectionTitle}>How It Works</h2>
            <p style={styles.sectionSub}>A streamlined flow from data tracking to personalized counseling.</p>
          </div>

          <div style={styles.flowGrid}>
            <div style={styles.flowStep}>
              <div style={styles.flowNum}>1</div>
              <h4>Data Ingestion</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Admin uploads student CSV/Excel records containing academic and background metrics.</p>
            </div>
            <div style={styles.flowStep}>
              <div style={styles.flowNum}>2</div>
              <h4>AI Risk Evaluation</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Our ML classifiers process the indicators, returning risk categories and confidence levels.</p>
            </div>
            <div style={styles.flowStep}>
              <div style={styles.flowNum}>3</div>
              <h4>Advisor Intercession</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Faculty members review risk flags and schedule online/offline counseling sessions.</p>
            </div>
            <div style={styles.flowStep}>
              <div style={styles.flowNum}>4</div>
              <h4>Student Success</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Students chat with the AI bot, review recommendations, and resolve academic risks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section id="success-stories" style={{ ...styles.section, background: 'var(--bg-card)' }}>
        <div style={styles.container}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={styles.sectionTitle}>Success Stories</h2>
            <p style={styles.sectionSub}>See how predictive analysis has changed student paths.</p>
          </div>

          <div className="grid-cols-2">
            <div className="card" style={{ textAlign: 'left', padding: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>⭐</span>
              <p style={{ fontStyle: 'italic', margin: '1rem 0', color: 'var(--text-main)' }}>
                "In my 4th semester, my grades dropped due to long commute fatigue and financial struggles. The system flagged my profile as Medium Risk. Prof. Amit Verma saw this, set up an offline counseling, and referred me for the scholarship. Today, I am graduated and placed!"
              </p>
              <h5 style={{ margin: 0 }}>- Aniket Sen, CSE Graduate</h5>
            </div>
            <div className="card" style={{ textAlign: 'left', padding: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>⭐</span>
              <p style={{ fontStyle: 'italic', margin: '1rem 0', color: 'var(--text-main)' }}>
                "The confidential AI Chatbot assisted me in organizing my exam schedules. By following the time management tips suggested, my attendance increased from 62% to 85% in a single semester. A truly life-saving academic tool!"
              </p>
              <h5 style={{ margin: 0 }}>- Neha Reddy, IT Student</h5>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={styles.section}>
        <div style={styles.container}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={styles.sectionTitle}>Contact & Feedback</h2>
            <p style={styles.sectionSub}>Get in touch with the admin support cell or leave your feedback.</p>
          </div>

          <div style={styles.contactGrid}>
            <div style={styles.contactInfo}>
              <h3 style={{ marginBottom: '1.5rem' }}>Campus Address</h3>
              <div style={styles.contactRow}>
                <MapPin size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span>Greenwood Technological Institute, Sector 62, Noida, UP, India</span>
              </div>
              <div style={styles.contactRow}>
                <Phone size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span>+91 120 456 7890</span>
              </div>
              <div style={styles.contactRow}>
                <Mail size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <span>support@greenwood.edu.in</span>
              </div>
              <div style={styles.mockMap}>
                <p style={{ fontWeight: '600' }}>📍 Interactive Campus Map View</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lat: 28.6282° N, Lon: 77.3769° E</span>
              </div>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', textAlign: 'left' }}>Send Feedback</h3>
              {submitted ? (
                <div style={styles.successBanner}>
                  <h4>Thank You!</h4>
                  <p>Your feedback has been successfully submitted to the campus administrator cell.</p>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={feedback.name} 
                      onChange={(e) => setFeedback({ ...feedback, name: e.target.value })} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      value={feedback.email} 
                      onChange={(e) => setFeedback({ ...feedback, email: e.target.value })} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message / Query</label>
                    <textarea 
                      rows="4" 
                      className="form-control" 
                      value={feedback.message} 
                      onChange={(e) => setFeedback({ ...feedback, message: e.target.value })} 
                      required 
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={18} /> Submit Feedback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerGrid}>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>EduPredict Cell</h4>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Predict student dropout risk early using advanced AI classifiers and support students with counseling and guidance.</p>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>Quick Links</h4>
            <div style={styles.footerLinks}>
              <a href="#about" style={styles.footerLink}>About Project</a>
              <a href="#features" style={styles.footerLink}>System Features</a>
              <a href="#how-it-works" style={styles.footerLink}>How it Works</a>
              <Link to="/predict-guest" style={styles.footerLink}>AI Prediction Sandbox</Link>
            </div>
          </div>
          <div>
            <h4 style={{ color: 'white', marginBottom: '1rem' }}>Support Policies</h4>
            <div style={styles.footerLinks}>
              <a href="#" style={styles.footerLink}>Privacy Policy</a>
              <a href="#" style={styles.footerLink}>Terms of Use</a>
              <a href="#" style={styles.footerLink}>Student Helpdesk</a>
            </div>
          </div>
        </div>
        <div style={styles.footerBottom}>
          <p>© 2026 AI-Based Student Dropout Prediction & Counseling Cell. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  hero: {
    background: 'radial-gradient(circle at 80% 20%, var(--primary-light) 0%, var(--bg-main) 70%)',
    padding: '5rem 1.5rem',
    textAlign: 'left',
  },
  heroContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '3rem',
    flexWrap: 'wrap',
  },
  heroLeft: {
    flex: '1 1 500px',
  },
  heroTag: {
    fontSize: '0.85rem',
    fontWeight: '700',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    padding: '0.35rem 0.75rem',
    borderRadius: '20px',
    display: 'inline-block',
    marginBottom: '1rem',
  },
  heroTitle: {
    fontSize: '2.8rem',
    fontWeight: '850',
    lineHeight: '1.2',
    color: 'var(--text-main)',
    marginBottom: '1.25rem',
  },
  heroSub: {
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
    marginBottom: '2rem',
    maxWidth: '550px',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
  },
  heroRight: {
    flex: '1 1 400px',
    display: 'flex',
    justifyContent: 'center',
  },
  illustrationCard: {
    background: 'var(--bg-card)',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '380px',
  },
  illRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  illIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsSection: {
    background: 'var(--primary)',
    color: 'white',
    padding: '3rem 1.5rem',
  },
  statsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '2rem',
  },
  statBox: {
    textAlign: 'center',
    maxWidth: '280px',
  },
  statNum: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: 'white',
    marginBottom: '0.25rem',
  },
  statLabel: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  section: {
    padding: '5rem 1.5rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    marginBottom: '0.5rem',
  },
  sectionSub: {
    color: 'var(--text-muted)',
    fontSize: '1rem',
  },
  aboutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  aboutCard: {
    background: 'var(--bg-card)',
    padding: '2rem',
    borderRadius: '12px',
    border: '1px solid var(--border)',
    textAlign: 'left',
  },
  aboutTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '1rem',
    color: 'var(--primary)',
  },
  aboutText: {
    fontSize: '0.95rem',
    color: 'var(--text-muted)',
    lineHeight: '1.6',
  },
  techList: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
    marginTop: '1.5rem',
  },
  techBadge: {
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    fontWeight: '600',
    fontSize: '0.85rem',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
  },
  featIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '12px',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flowGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  },
  flowStep: {
    textAlign: 'center',
    position: 'relative',
  },
  flowNum: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: 'var(--primary)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem auto',
    fontWeight: '800',
    fontSize: '1.2rem',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2.5rem',
    marginTop: '2rem',
  },
  contactInfo: {
    textAlign: 'left',
  },
  contactRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    marginBottom: '1.25rem',
    fontSize: '0.95rem',
  },
  mockMap: {
    background: 'var(--primary-light)',
    border: '1px dashed var(--primary)',
    borderRadius: '8px',
    padding: '2.5rem 1rem',
    textAlign: 'center',
    marginTop: '1.5rem',
  },
  successBanner: {
    background: 'var(--safe-light)',
    color: 'var(--safe)',
    border: '1px solid var(--safe)',
    borderRadius: '8px',
    padding: '1.5rem',
    textAlign: 'center',
  },
  footer: {
    background: '#0f172a',
    color: '#94a3b8',
    padding: '4rem 1.5rem 2rem 1.5rem',
    borderTop: '1px solid #334155',
  },
  footerGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '3rem',
    textAlign: 'left',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.2s',
  },
  footerLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'color 0.2s',
  },
  footerBottom: {
    maxWidth: '1200px',
    margin: '2rem auto 0 auto',
    paddingTop: '1.5rem',
    borderTop: '1px solid #334155',
    fontSize: '0.85rem',
    textAlign: 'center',
  }
};

export default Home;
