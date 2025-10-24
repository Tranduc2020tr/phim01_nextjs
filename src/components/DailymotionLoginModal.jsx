"use client";

import React, { useState, useEffect } from "react";
import "./DailymotionLoginModal.scss";

/**
 * Modal đăng nhập Dailymotion giống như hộp thoại browser authentication
 */
export default function DailymotionLoginModal({
  isOpen,
  onClose,
  onLogin,
  domain = "upload-002.dmcdn.net",
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Reset form khi modal mở
  useEffect(() => {
    if (isOpen) {
      setUsername("");
      setPassword("");
      setError("");
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Simulate login process
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Call the login callback
      if (onLogin) {
        await onLogin(username, password);
      }

      onClose();
    } catch (err) {
      setError("Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUsername("");
    setPassword("");
    setError("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="dailymotion-login-modal">
      <div className="modal-content">
        {/* Header */}
        <div className="modal-header">
          <div className="domain-icon">
            🌐
          </div>
          <span className="domain-name">
            {domain}
          </span>
        </div>

        {/* Warning Message */}
        <div className="warning-message">
          <p>
            This site is asking you to sign in. Warning: Your login information
            will be shared with {domain}, not the website you are currently
            visiting.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div className="form-group">
            <label>
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </div>

          {/* Password Field */}
          <div className="form-group password-group">
            <label>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="action-buttons">
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-button"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="submit-button"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
