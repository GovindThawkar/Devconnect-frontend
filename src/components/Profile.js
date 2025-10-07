import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        setError("Failed to load profile. Please login again.");
        setTimeout(() => {
          localStorage.removeItem("token");
          navigate("/login");
        }, 2000);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <p className="error-text">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-content">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="avatar-status"></div>
          </div>

          <div className="profile-header-info">
            <h1 className="profile-name">{user.name}</h1>
            <p className="profile-email">{user.email}</p>
            <div className="profile-badge">
              <span className="badge-icon">✨</span>
              <span>Developer</span>
            </div>
          </div>
        </div>

        {/* Profile Stats */}
        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-info">
              <div className="stat-value">12</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <div className="stat-value">48</div>
              <div className="stat-label">Connections</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <div className="stat-value">156</div>
              <div className="stat-label">Contributions</div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="profile-details">
          <div className="detail-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="section-icon">📝</span>
                About Me
              </h2>
            </div>
            <div className="detail-card">
              <p className="detail-text">
                {user.bio ||
                  "No bio added yet. Tell the community about yourself!"}
              </p>
            </div>
          </div>

          <div className="detail-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="section-icon">💻</span>
                Tech Stack
              </h2>
            </div>
            <div className="detail-card">
              {user.stack ? (
                <div className="tech-stack">
                  {user.stack.split(",").map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="detail-text">
                  No tech stack added yet. Add your skills to showcase your
                  expertise!
                </p>
              )}
            </div>
          </div>

          <div className="detail-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="section-icon">🎯</span>
                Quick Info
              </h2>
            </div>
            <div className="detail-card">
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Member Since</span>
                  <span className="info-value">
                    {new Date().toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Account Status</span>
                  <span className="info-value status-active">
                    <span className="status-dot"></span>
                    Active
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Profile Views</span>
                  <span className="info-value">234</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Reputation</span>
                  <span className="info-value">⭐ 4.8/5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="profile-actions">
          <button className="action-btn btn-primary">
            <span className="btn-icon">✏️</span>
            Edit Profile
          </button>
          <button className="action-btn btn-secondary">
            <span className="btn-icon">⚙️</span>
            Settings
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="profile-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>
    </div>
  );
};

export default Profile;
