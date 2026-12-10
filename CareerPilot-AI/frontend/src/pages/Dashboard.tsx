
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="cp-dashboard">

      {/* Sidebar */}
      <aside className="cp-sidebar">

        <div className="cp-brand">
          CareerPilot <span>AI</span>
        </div>

        <p className="cp-menu-label">MAIN MENU</p>

        <nav className="cp-menu">
          <a href="#overview" className="active">
            🏠 Dashboard
          </a>
          <a href="#profile">👤 My Profile</a>
          <a href="#resume">📄 My Resume</a>
          <a href="#skills">💡 My Skills</a>
          <a href="#jobs">💼 Explore Jobs</a>
          <a href="#applications">📋 Applications</a>
          <a href="#interviews">🎤 AI Interview</a>
        </nav>

        <div className="cp-sidebar-bottom">
          <Link to="/">← Back to Home</Link>
          <Link to="/login">Logout</Link>
        </div>

      </aside>

      {/* Main Content */}
      <main className="cp-main" id="overview">

        {/* Topbar */}
        <header className="cp-topbar">
          <div>
            <h2>Student Dashboard</h2>
            <p>Track your career development in one place.</p>
          </div>

          <div className="cp-user">
            <div className="cp-avatar">S</div>
            <div>
              <strong>Student</strong>
              <p>Student Account</p>
            </div>
          </div>
        </header>

        {/* Welcome */}
        <section className="cp-welcome">
          <div>
            <p>YOUR CAREER JOURNEY STARTS HERE</p>
            <h1>Welcome back, Student! 👋</h1>
            <span>
              Build your skills, improve your resume and
              discover opportunities.
            </span>
          </div>
        </section>

        {/* Statistics */}
        <section className="cp-stats">

          <div className="cp-stat-card">
            <div className="cp-stat-icon">🎯</div>
            <p>Career Readiness</p>
            <h2>0%</h2>
            <span>Assessment pending</span>
          </div>

          <div className="cp-stat-card">
            <div className="cp-stat-icon">📄</div>
            <p>Resume Status</p>
            <h2>Pending</h2>
            <span>Upload your resume</span>
          </div>

          <div className="cp-stat-card">
            <div className="cp-stat-icon">💼</div>
            <p>Matched Jobs</p>
            <h2>0</h2>
            <span>No matches yet</span>
          </div>

          <div className="cp-stat-card">
            <div className="cp-stat-icon">📨</div>
            <p>Applications</p>
            <h2>0</h2>
            <span>No applications yet</span>
          </div>

        </section>

        {/* Profile and Resume */}
        <section className="cp-content-grid">

          <div className="cp-panel" id="profile">
            <div className="cp-panel-heading">
              <h3>Profile Completion</h3>
              <span>0%</span>
            </div>

            <div className="cp-progress">
              <div></div>
            </div>

            <p className="cp-muted">
              Complete your student profile to get better
              career recommendations.
            </p>

            <ul className="cp-checklist">
              <li>○ Add personal information</li>
              <li>○ Add education details</li>
              <li>○ Add technical skills</li>
              <li>○ Add experience and projects</li>
            </ul>
          </div>

          <div className="cp-panel" id="resume">
            <h3>Resume Management</h3>

            <div className="cp-resume-box">
              <div className="cp-resume-icon">📑</div>
              <h3>No Resume Uploaded</h3>
              <p>
                Your resume will appear here after uploading.
              </p>
              <span className="cp-status">Awaiting upload</span>
            </div>
          </div>

        </section>

        {/* Skills */}
        <section className="cp-panel cp-section" id="skills">
          <h3>My Technical Skills</h3>
          <p className="cp-muted">
            Your extracted and verified skills will appear here.
          </p>

          <div className="cp-skills">
            <span>Java</span>
            <span>Python</span>
            <span>React</span>
            <span>SQL</span>
            <span>Data Structures</span>
          </div>

          <p className="cp-demo-note">
            Sample skills for interface demonstration.
            Real skills will come from your profile and resume.
          </p>
        </section>

        {/* Job Applications */}
        <section className="cp-panel cp-section" id="jobs">
          <div className="cp-panel-heading">
            <h3>Job Opportunities</h3>
            <span>Coming soon</span>
          </div>

          <p className="cp-muted">
            Suitable jobs based on your skills and resume
            will be displayed here.
          </p>
        </section>

        <section className="cp-panel cp-section" id="applications">
          <h3>Application Tracking</h3>
          <p className="cp-muted">
            Track applied jobs, interview invitations and
            application progress here.
          </p>
        </section>

        <section className="cp-panel cp-section" id="interviews">
          <h3>AI Interview Practice</h3>
          <p className="cp-muted">
            Prepare for technical and HR interviews with
            personalized AI practice sessions.
          </p>
        </section>

        <footer className="cp-footer">
          CareerPilot AI © 2026. Navigate your career with intelligence.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
