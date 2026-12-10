
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">
          CareerPilot <span>AI</span>
        </h2>

        <div className="nav-links">
          <a href="#features">Features</a>
          <Link to="/login">Login</Link>
          <Link to="/register">
            <button className="signup-btn">Get Started</button>
          </Link>
        </div>
      </nav>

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
            Analyze your resume, discover your skills,
            find suitable jobs and prepare for interviews
            with CareerPilot AI.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="primary-btn">
                Start Your Journey →
              </button>
            </Link>

            <Link to="/login">
              <button className="secondary-btn">
                Login
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Build Your Career With AI</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Resume Analysis</h3>
            <p>Improve your resume with AI.</p>
          </div>

          <div className="feature-card">
            <h3>Smart Job Matching</h3>
            <p>Discover suitable opportunities.</p>
          </div>

          <div className="feature-card">
            <h3>Skill Gap Analysis</h3>
            <p>Identify missing technical skills.</p>
          </div>

          <div className="feature-card">
            <h3>AI Interview</h3>
            <p>Practice interviews and get feedback.</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>CareerPilot AI</h2>
        <p>Navigate your career with intelligence.</p>
      </footer>

    </div>
  );
}

export default Home;
