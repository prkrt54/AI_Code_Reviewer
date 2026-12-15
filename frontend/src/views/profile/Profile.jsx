import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowLeft,
  FaSave,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
import "./Profile.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Profile = () => {
  const navigate = useNavigate();
  const { user, token, logout, updateUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile(response.data.user);
        setName(response.data.user.name);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [token]);

  async function handleUpdateProfile(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const response = await axios.put(
        `${API_BASE_URL}/auth/profile`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setProfile(response.data.user);
      updateUser(response.data.user);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile");
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setChangingPassword(true);

    try {
      const response = await axios.put(
        `${API_BASE_URL}/auth/change-password`,
        { currentPassword, newPassword },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setCurrentPassword("");
      setNewPassword("");
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to change password");
    } finally {
      setChangingPassword(false);
    }
  }

  if (loading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <main className="home profile-page">
      <section className="home-section">
        <nav className="top-nav">
          <div className="brand-lockup">
            <div className="brand-mark">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div>
              <strong>Code Reviewer</strong>
              <small>AI project workspace</small>
            </div>
          </div>

          <div className="header-actions">
            <div className="profile-chip">
              <span className="profile-avatar">
                {(profile?.name || user?.name || "U").charAt(0).toUpperCase()}
              </span>
              <span className="profile-name">
                {profile?.name || user?.name || "User"}
              </span>
            </div>
            <button
              className="logout-btn"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </div>
        </nav>

        <div className="profile-heading">
          <button className="profile-back-btn" onClick={() => navigate("/")}>
            <FaArrowLeft /> Back to Dashboard
          </button>

          <p className="eyebrow">Account settings</p>
          <h1>My Profile</h1>
          <p>Manage your personal information and account security.</p>
        </div>

        {message && <div className="profile-success">{message}</div>}
        {error && <div className="profile-error">{error}</div>}

        <div className="profile-content">
          <section className="profile-card profile-overview">
            <div className="profile-large-avatar">
              {(profile?.name || "U").charAt(0).toUpperCase()}
            </div>
            <h2>{profile?.name}</h2>
            <p>{profile?.email}</p>
            <span className="profile-member-badge">Workspace Member</span>
          </section>

          <section className="profile-card">
            <div className="profile-card-heading">
              <div className="profile-card-icon">
                <FaUser />
              </div>
              <div>
                <h2>Personal Information</h2>
                <p>Update your account details.</p>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile}>
              <label>Full Name</label>
              <div className="profile-input-wrapper">
                <FaUser />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <label>Email Address</label>
              <div className="profile-input-wrapper disabled-input">
                <FaEnvelope />
                <input type="email" value={profile?.email || ""} disabled />
              </div>

              <button className="profile-submit-btn" disabled={saving}>
                <FaSave />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </section>

          <section className="profile-card">
            <div className="profile-card-heading">
              <div className="profile-card-icon">
                <FaLock />
              </div>
              <div>
                <h2>Change Password</h2>
                <p>Keep your account secure.</p>
              </div>
            </div>

            <form onSubmit={handleChangePassword}>
              <label>Current Password</label>
              <div className="profile-input-wrapper password-input-wrapper">
                <FaLock />
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              <label>New Password</label>
              <div className="profile-input-wrapper password-input-wrapper">
                <FaLock />
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              <button
                className="profile-submit-btn"
                disabled={changingPassword}
              >
                <FaLock />
                {changingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
};

export default Profile;
