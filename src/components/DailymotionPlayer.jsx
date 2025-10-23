"use client";

import React, { useState, useEffect } from "react";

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
        className={`flex items-center justify-center bg-gray-900 ${className}`}
        style={{ width, height }}
      >
        <div className="text-white">Đang tải video...</div>
      </div>
    );
  }

  if (error || !movie?.dailymotion_iframe) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-900 ${className}`}
        style={{ width, height }}
      >
        <div className="text-white text-center">
          <p>Không có video để phát</p>
          {movie?.dailymotion_video_id && (
            <p className="text-sm text-gray-400 mt-2">
              Video ID: {movie.dailymotion_video_id}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div
        dangerouslySetInnerHTML={{
          __html: movie.dailymotion_iframe,
        }}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default DailymotionPlayer;
