
import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">
          CareerPilot <span>AI</span>
        </h2>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="login-btn">Login</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-content">
          <p className="tagline">
            YOUR AI-POWERED CAREER COMPANION
          </p>

          <h1>
            Your Career.
            <br />
            Your Future.
            <br />
            <span>Powered by AI.</span>
          </h1>

          <p className="description">
            Discover your strengths, analyze your resume,
            identify skill gaps and prepare for your dream job
            with your personal AI career assistant.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start Your Journey →
            </button>

            <button className="secondary-btn">
              Explore Features
            </button>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="preview-card">
          <p className="preview-label">YOUR CAREER OVERVIEW</p>

          <h2>Welcome, Student! 👋</h2>

          <div className="score-card">
            <p>Career Readiness Score</p>
            <h1>78%</h1>
            <p className="score-note">
              Keep improving your skills!
            </p>
          </div>

          <div className="stats">
            <div>
              <h3>12</h3>
              <p>Skills</p>
            </div>

            <div>
              <h3>08</h3>
              <p>Jobs Matched</p>
            </div>

            <div>
              <h3>65%</h3>
              <p>Profile</p>
            </div>
          </div>
        </div>

      </section>

      {/* Features */}
      <section className="features" id="features">
        <h2>Everything You Need to Build Your Career</h2>

        <p className="feature-description">
          One platform to prepare, improve and achieve.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📄 Resume Analysis</h3>
            <p>
              Upload your resume and receive AI-powered
              suggestions to improve it.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎯 Smart Job Matching</h3>
            <p>
              Discover employment opportunities based
              on your skills and qualifications.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Skill Gap Analysis</h3>
            <p>
              Understand missing skills and identify
              what you need to learn.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Interview</h3>
            <p>
              Practice interviews and receive feedback
              to improve your performance.
            </p>
          </div>

        </div>
      </section>

      <footer id="about">
        <h2>CareerPilot AI</h2>
        <p>
          Navigate your career with intelligence.
        </p>
        <p>© 2026 CareerPilot AI. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
