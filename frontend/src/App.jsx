
import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <img
  src="/tracktask-logo.png"
  alt="TrackTask Logo"
  className="logo-image"
/>
          <span>TrackTask</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="/login" className="nav-login">
            Log In
          </a>
          <a href="/register" className="nav-button">
            Create Account
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <span className="hero-tag">
            YOUR PERSONAL PRODUCTIVITY PARTNER
          </span>

          <h1>
            Plan your time.
            <br />
            <span>Track your progress.</span>
            <br />
            Get things done.
          </h1>

          <p className="hero-description">
            Stay organized, manage your daily tasks, and build
            better habits with TrackTask. Everything you need
            to make your day more productive, all in one place.
          </p>

          <div className="hero-buttons">
            <a href="#features" className="primary-button">
              Get Started <span>→</span>
            </a>

            <a href="#about" className="secondary-button">
              Learn More
            </a>
          </div>

          <div className="hero-note">
            <span className="check-icon">✓</span>
            Make every day count.
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">

        <div className="section-heading">
          <span>WHAT TRACKTASK OFFERS</span>
          <h2>Everything you need to stay on track.</h2>
          <p>
            Simple tools to help you organize your time
            and achieve your daily goals.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Task Management</h3>
            <p>
              Create, organize, update, and complete your daily
              tasks without losing track of anything.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">◷</div>
            <h3>Smart Reminders</h3>
            <p>
              Set reminders for your tasks and stay on schedule
              with timely notifications.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">▥</div>
            <h3>Progress Tracking</h3>
            <p>
              Monitor your completed tasks and understand
              how productive your days are.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">▦</div>
            <h3>Calendar & Scheduling</h3>
            <p>
              Plan your days and weeks with an organized
              calendar and schedule.
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">

        <div className="about-content">
          <span>ABOUT TRACKTASK</span>

          <h2>Small steps. Better days. Bigger goals.</h2>

          <p>
            TrackTask helps you turn your plans into action.
            Organize your responsibilities, stay consistent,
            and celebrate your progress one task at a time.
          </p>

          <a href="#home" className="about-button">
            Back to Top ↑
          </a>
        </div>

      </section>

      {/* Footer */}
      <footer className="footer">

        <a href="#home" className="logo">
          <img
  src="/tracktask-logo.png"
  alt="TrackTask Logo"
  className="logo-image"
/>
          <span>TrackTask</span>
        </a>

        <p>
          Plan your time. Track your progress. Get things done.
        </p>

        <small>
          © 2026 TrackTask. All rights reserved.
        </small>

      </footer>

    </div>
  )
}

export default App
