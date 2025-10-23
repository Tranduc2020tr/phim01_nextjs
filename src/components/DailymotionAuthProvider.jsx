"use client";

import React, { useState, useEffect } from "react";
import DailymotionLoginModal from "./DailymotionLoginModal";

/**
 * Hook để tự động hiển thị login modal khi Dailymotion authentication fails
 */
export function useDailymotionAuth() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [authError, setAuthError] = useState(null);

  const checkAuthAndShowModal = async (apiCall) => {
    try {
      const result = await apiCall();
      return result;
    } catch (error) {
      // Kiểm tra nếu lỗi liên quan đến authentication
      if (
        error.message.includes("Chưa có token") ||
        error.message.includes("authentication") ||
        error.message.includes("unauthorized")
      ) {
        setAuthError(error.message);
        setShowLoginModal(true);
        throw error;
      }
      throw error;
    }
  };

  const handleLogin = async (username, password) => {
    try {
      // Gọi API để authenticate với Dailymotion
      const response = await fetch("/api/dailymotion/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        setAuthError(null);
        setShowLoginModal(false);
        return true;
      } else {
        throw new Error("Authentication failed");
      }
    } catch (error) {
      throw new Error("Login failed. Please check your credentials.");
    }
  };

  const closeModal = () => {
    setShowLoginModal(false);
    setAuthError(null);
  };

  return {
    showLoginModal,
    authError,
    checkAuthAndShowModal,
    handleLogin,
    closeModal,
  };
}

/**
 * Component wrapper để hiển thị login modal
 */
export function DailymotionAuthProvider({
  children,
  showModal,
  onClose,
  onLogin,
}) {
  return (
    <>
      {children}
      <DailymotionLoginModal
        isOpen={showModal}
        onClose={onClose}
        onLogin={onLogin}
        domain="upload-002.dmcdn.net"
      />
    </>
  );
}
