import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>Welcome to the Future of Developer Networking</span>
          </div>

          <h1 className="hero-title">
            Connect, Collaborate,
            <br />
            <span className="gradient-text">Build Together</span>
          </h1>

          <p className="hero-description">
            Join a thriving community of developers. Share your expertise,
            discover new opportunities, and build amazing projects together.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">
              Get Started
              <span className="btn-icon">→</span>
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Developers</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">💻</div>
            <div className="card-text">Full Stack</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">🎨</div>
            <div className="card-text">UI/UX Design</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">📱</div>
            <div className="card-text">Mobile Dev</div>
          </div>
          <div className="floating-card card-4">
            <div className="card-icon">🤖</div>
            <div className="card-text">AI/ML</div>
          </div>
          <div className="hero-circle circle-1"></div>
          <div className="hero-circle circle-2"></div>
          <div className="hero-circle circle-3"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose DevConnect?</h2>
          <p className="section-subtitle">
            Everything you need to grow your developer career
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3 className="feature-title">Fast & Secure</h3>
            <p className="feature-description">
              Lightning-fast performance with enterprise-grade security to keep
              your data safe.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3 className="feature-title">Global Network</h3>
            <p className="feature-description">
              Connect with developers from around the world and expand your
              professional network.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3 className="feature-title">Share Knowledge</h3>
            <p className="feature-description">
              Share your expertise, learn from others, and grow together as a
              community.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3 className="feature-title">Find Opportunities</h3>
            <p className="feature-description">
              Discover exciting projects, collaborations, and career
              opportunities.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔧</div>
            <h3 className="feature-title">Showcase Skills</h3>
            <p className="feature-description">
              Build your developer profile and showcase your tech stack to the
              world.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">Real-time Updates</h3>
            <p className="feature-description">
              Stay updated with real-time notifications and never miss an
              opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Start Your Journey?</h2>
          <p className="cta-description">
            Join thousands of developers who are already building their future
            with DevConnect.
          </p>
          <Link to="/register" className="btn btn-cta">
            Create Your Account
            <span className="btn-icon">→</span>
          </Link>
        </div>
        <div className="cta-glow"></div>
      </section>
    </div>
  );
};

export default Home;
