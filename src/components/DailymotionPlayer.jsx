"use client";

import React, { useState, useEffect } from "react";
import "./DailymotionPlayer.scss";

/**
 * Component để hiển thị video Dailymotion bằng iframe
 */
const DailymotionPlayer = ({
  movie,
  className = "",
  width = "100%",
  height = "400px",
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (movie?.dailymotion_iframe) {
      setIsLoading(false);
    } else {
      setError("Không có video để phát");
      setIsLoading(false);
    }
  }, [movie]);

  if (isLoading) {
    return (
      <div
        className={`dailymotion-player loading ${className}`}
        style={{ width, height }}
      >
        <div className="loading-text">Đang tải video...</div>
      </div>
    );
  }

  if (error || !movie?.dailymotion_iframe) {
    return (
      <div
        className={`dailymotion-player error ${className}`}
        style={{ width, height }}
      >
        <div className="error-content">
          <p className="error-message">Không có video để phát</p>
          {movie?.dailymotion_video_id && (
            <p className="video-id">
              Video ID: {movie.dailymotion_video_id}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`dailymotion-player player-container ${className}`} style={{ width, height }}>
      <div
        className="iframe-container"
        dangerouslySetInnerHTML={{
          __html: movie.dailymotion_iframe,
        }}
      />
    </div>
  );
};

export default DailymotionPlayer;
