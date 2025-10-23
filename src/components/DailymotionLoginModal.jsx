"use client";

import React, { useState, useEffect } from "react";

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
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#2d2d2d",
          borderRadius: "8px",
          padding: "24px",
          width: "400px",
          maxWidth: "90vw",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.5)",
          border: "1px solid #404040",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "16px",
            paddingBottom: "12px",
            borderBottom: "1px solid #404040",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              backgroundColor: "#4a9eff",
              borderRadius: "50%",
              marginRight: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "10px",
              color: "white",
            }}
          >
            🌐
          </div>
          <span
            style={{
              color: "#ffffff",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            {domain}
          </span>
        </div>

        {/* Warning Message */}
        <div
          style={{
            backgroundColor: "#3a3a3a",
            padding: "12px",
            borderRadius: "4px",
            marginBottom: "20px",
            border: "1px solid #555",
          }}
        >
          <p
            style={{
              color: "#e0e0e0",
              fontSize: "14px",
              margin: 0,
              lineHeight: "1.4",
            }}
          >
            This site is asking you to sign in. Warning: Your login information
            will be shared with {domain}, not the website you are currently
            visiting.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div style={{ marginBottom: "16px" }}>
            <label
              style={{
                display: "block",
                color: "#ffffff",
                fontSize: "14px",
                marginBottom: "6px",
                fontWeight: "500",
              }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                backgroundColor: "#1a1a1a",
                border: "1px solid #555",
                borderRadius: "4px",
                color: "#ffffff",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
              placeholder="Enter your username"
            />
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                color: "#ffffff",
                fontSize: "14px",
                marginBottom: "6px",
                fontWeight: "500",
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                backgroundColor: "#1a1a1a",
                border: "1px solid #555",
                borderRadius: "4px",
                color: "#ffffff",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
              placeholder="Enter your password"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div
              style={{
                backgroundColor: "#4a1a1a",
                border: "1px solid #8b0000",
                color: "#ff6b6b",
                padding: "8px 12px",
                borderRadius: "4px",
                marginBottom: "16px",
                fontSize: "14px",
              }}
            >
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
            }}
          >
            <button
              type="button"
              onClick={handleCancel}
              style={{
                padding: "10px 20px",
                backgroundColor: "#555",
                color: "#ffffff",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                cursor: "pointer",
                fontWeight: "500",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "10px 20px",
                backgroundColor: loading ? "#555" : "#00bcd4",
                color: "#ffffff",
                border: "none",
                borderRadius: "4px",
                fontSize: "14px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "500",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
