"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Hls from "hls.js";
import "./MoviesCard.css";

function MovieCard({ movies, categoryTitle }) {
  const ITEMS_PER_PAGE = 5;
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [animationDirection, setAnimationDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const isValidMovies = Array.isArray(movies) && movies.length > 0;
  const router = useRouter();

  // Actions
  const watchMovie = (movie, e) => {
    e.preventDefault();

    // Tạo slug (chuyển không dấu, gạch ngang)
    const slug = movie.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    // Chuyển hướng đến trang chi tiết phim mới
    router.push(`/moviesphim/${slug}.${movie.id}`);
  };

  const addToWishlist = (title, e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Added to wishlist: ${title}`);
  };

  const showDetails = (title, e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log(`Showing details for: ${title}`);
  };

  // Pagination
  const goToPage = (page, direction = null) => {
    if (isAnimating) return;

    const pages =
      Math.ceil((isValidMovies ? movies.length : 0) / ITEMS_PER_PAGE) || 1;
    const clamped = Math.max(0, Math.min(page, pages - 1));

    if (clamped === currentPage) return;

    setAnimationDirection(direction);
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentPage(clamped);
      setTimeout(() => {
        setIsAnimating(false);
        setAnimationDirection(null);
      }, 600);
    }, 300);
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1, "left");
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      goToPage(currentPage + 1, "right");
    }
  };

  useEffect(() => {
    const pages =
      Math.ceil((isValidMovies ? movies.length : 0) / ITEMS_PER_PAGE) || 1;
    setTotalPages(pages);
    setCurrentPage(0);
  }, [movies, isValidMovies]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      else if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentPage, totalPages]);

  if (!isValidMovies) {
    return <div className="text-white p-5">No movies available</div>;
  }

  // Reusable HLS video component with better error handling
  const HlsVideo = ({ src, fallbackImage, ...videoProps }) => {
    const videoRef = useRef(null);
    const [hasError, setHasError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [videoLoaded, setVideoLoaded] = useState(false);

    useEffect(() => {
      const videoElement = videoRef.current;
      if (!videoElement || !src) {
        setIsLoading(false);
        return;
      }

      // Reset states
      setHasError(false);
      setIsLoading(true);
      setVideoLoaded(false);

      // Check if src is a valid URL
      const isValidUrl = src && typeof src === "string" && src.trim() !== "";
      if (!isValidUrl) {
        console.warn("Invalid video URL:", src);
        setHasError(true);
        setIsLoading(false);
        return;
      }

      console.log("HlsVideo: Setting up video with src:", src);

      const isHls = src.includes(".m3u8");
      const isDailymotionUpload =
        src.includes("upload-") && src.includes("dmcdn.net");

      // Skip Dailymotion upload URLs as they're not playable
      if (isDailymotionUpload) {
        console.warn("Skipping Dailymotion upload URL:", src);
        setHasError(true);
        setIsLoading(false);
        return;
      }

      let hlsInstance;

      try {
        if (isHls && Hls.isSupported()) {
          hlsInstance = new Hls({
            enableWorker: true,
            lowLatencyMode: true,
            backBufferLength: 90,
          });

          hlsInstance.loadSource(src);
          hlsInstance.attachMedia(videoElement);

          // Handle HLS events
          hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
            setIsLoading(false);
            setVideoLoaded(true);
          });

          hlsInstance.on(Hls.Events.ERROR, (_event, data) => {
            console.error("HLS Error:", data);
            setIsLoading(false);

            if (!data.fatal) return;

            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
              hlsInstance.startLoad();
            } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
              hlsInstance.recoverMediaError();
            } else {
              setHasError(true);
              hlsInstance.destroy();
            }
          });
        } else if (videoElement.canPlayType("application/vnd.apple.mpegurl")) {
          videoElement.src = src;
          setIsLoading(false);
          setVideoLoaded(true);
        } else {
          // For regular MP4 videos
          console.log("HlsVideo: Setting up regular MP4 video:", src);
          videoElement.src = src;
          setIsLoading(false);
          setVideoLoaded(true);
        }

        // Handle video events
        const onLoadStart = () => {
          setIsLoading(true);
          setVideoLoaded(false);
        };
        
        const onCanPlay = () => {
          setIsLoading(false);
          setVideoLoaded(true);
        };
        
        const onLoadedData = () => {
          setIsLoading(false);
          setVideoLoaded(true);
        };
        
        const onError = (e) => {
          console.error("Video load error for URL:", src, e);
          setHasError(true);
          setIsLoading(false);
          setVideoLoaded(false);
        };
        
        const onEnded = () => {
          try {
            videoElement.currentTime = 0;
            const playPromise = videoElement.play();
            if (playPromise && typeof playPromise.then === "function") {
              playPromise.catch(() => {});
            }
          } catch {}
        };

        videoElement.addEventListener("loadstart", onLoadStart);
        videoElement.addEventListener("canplay", onCanPlay);
        videoElement.addEventListener("loadeddata", onLoadedData);
        videoElement.addEventListener("error", onError);
        videoElement.addEventListener("ended", onEnded);

        return () => {
          if (hlsInstance) hlsInstance.destroy();
          videoElement.removeEventListener("loadstart", onLoadStart);
          videoElement.removeEventListener("canplay", onCanPlay);
          videoElement.removeEventListener("loadeddata", onLoadedData);
          videoElement.removeEventListener("error", onError);
          videoElement.removeEventListener("ended", onEnded);
        };
      } catch (error) {
        console.error("Error setting up video:", error);
        setHasError(true);
        setIsLoading(false);
        setVideoLoaded(false);
      }
    }, [src]);

    // Show fallback image if video has error or no src
    if (hasError || !src) {
      return (
        <div
          className="video-fallback"
          style={{
            width: "100%",
            height: "100%",
            background: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "14px",
          }}
        >
          {fallbackImage ? (
            <img
              src={fallbackImage}
              alt="Video preview"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span>Video không khả dụng</span>
          )}
        </div>
      );
    }

    return (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {isLoading && !videoLoaded && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "14px",
              zIndex: 1,
            }}
          >
            Đang tải video...
          </div>
        )}
        <video 
          ref={videoRef} 
          {...videoProps}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: videoLoaded ? "block" : "none"
          }}
        />
      </div>
    );
  };

  return (
    <>
      <style>{`
        
      `}</style>

      <div className="movie-container">
        <div className="topics-list">
          <div className="collection">
            <div className="row-topic-list">
              <div className="intro-list">
                <h2
                  style={{
                    background:
                      "linear-gradient(235deg, rgb(255, 255, 255) 30%, rgb(103, 65, 150) 130%)",
                    color: "transparent",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                  }}
                >
                  {categoryTitle}
                </h2>
              </div>
              <div className="info-list">
                <a href="#">
                  <p style={{ margin: 0 }}>Xem chủ đề</p>
                  <span>›</span>
                </a>
              </div>
            </div>

            <div className="row-content-list-wrapper">
              <div className="slider-container">
                <button
                  className="nav-btn nav-prev"
                  onClick={handlePrev}
                  disabled={currentPage === 0}
                >
                  ‹
                </button>
                <div className="row-content-list-inner">
                  <div className="row-content-list">
                    {movies
                      .slice(
                        currentPage * ITEMS_PER_PAGE,
                        (currentPage + 1) * ITEMS_PER_PAGE
                      )
                      .map((movie, index) => {
                        const animationClass =
                          animationDirection === "right"
                            ? "slide-in-right"
                            : animationDirection === "left"
                              ? "slide-in-left"
                              : "";

                        return (
                          <div
                            className={`phim-list ${animationClass}`}
                            key={
                              movie.id ??
                              `${movie.title}-${
                                index + currentPage * ITEMS_PER_PAGE
                              }`
                            }
                            style={{
                              animationDelay: `${index * 0.1}s`,
                            }}
                          >
                            <div className="phim1">
                              <div className="phim-img">
                                <img src={movie.image} alt={movie.title} />
                                <div className="episode-badge">
                                  {movie.episode}
                                </div>
                                <div className="quality-badge">
                                  {movie.quality}
                                </div>
                              </div>
                              <div className="title-phim1">
                                <h4 className="item-title-phim1">
                                  <a href={movie.link} title={movie.title}>
                                    {movie.title}
                                  </a>
                                </h4>
                                <h4 className="item-title2-phim1">
                                  <a href={movie.link} title={movie.subtitle}>
                                    {movie.subtitle}
                                  </a>
                                </h4>
                              </div>

                              {/* CSS-only Popup with Video */}
                              <div className="mpt-popup">
                                <div className="mpt-popup-image">
                                  {(movie.videotrailer || movie.video) && (
                                    <HlsVideo
                                      className="mpt-popup-video-tag"
                                      src={movie.videotrailer || movie.video}
                                      fallbackImage={movie.image}
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      onLoadStart={() => console.log(`Video loading started for: ${movie.title}`)}
                                      onCanPlay={() => console.log(`Video can play for: ${movie.title}`)}
                                      onError={(e) => console.error(`Video error for ${movie.title}:`, e)}
                                    />
                                  )}
                                  <div className="mpt-popup-gradient" />

                                  <div className="mpt-popup-head">
                                    <h2 className="mpt-popup-title">
                                      {movie.title}
                                    </h2>
                                    <p className="mpt-popup-subtitle">
                                      {movie.subtitle || ""}
                                    </p>
                                    <div className="mpt-btn-row">
                                      <button
                                        className="mpt-btn-primary"
                                        onClick={(e) => watchMovie(movie, e)}
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                          width="14"
                                          height="14"
                                          fill="currentColor"
                                        >
                                          <path d="M8 5v14l11-7L8 5z"></path>
                                        </svg>
                                        Xem
                                      </button>
                                      <button
                                        className="mpt-btn-icon"
                                        onClick={(e) =>
                                          addToWishlist(movie.title, e)
                                        }
                                        title="Thích"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                          width="14"
                                          height="14"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                        >
                                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                                        </svg>
                                      </button>
                                      <button
                                        className="mpt-btn-icon"
                                        onClick={(e) =>
                                          showDetails(movie.title, e)
                                        }
                                        title="Chi tiết"
                                      >
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          viewBox="0 0 24 24"
                                          width="14"
                                          height="14"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                        >
                                          <circle cx="12" cy="12" r="10" />
                                          <polyline points="12 6 12 12 16 14" />
                                        </svg>
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <div className="mpt-popup-body">
                                  <div className="mpt-stats">
                                    {movie.rating && (
                                      <span className="mpt-tag-imdb">
                                        {movie.rating}
                                      </span>
                                    )}
                                    {movie.year && (
                                      <span className="mpt-year">
                                        {movie.year}
                                      </span>
                                    )}
                                    {movie.duration && (
                                      <span className="mpt-year">
                                        {movie.duration}
                                      </span>
                                    )}
                                  </div>

                                  {movie.genre && (
                                    <div className="mpt-genres">
                                      {String(movie.genre)
                                        .split(",")
                                        .slice(0, 3)
                                        .map((g, idx) => (
                                          <span
                                            key={idx}
                                            className="mpt-genre-pill"
                                          >
                                            {g.trim()}
                                          </span>
                                        ))}
                                    </div>
                                  )}

                                  {movie.description && (
                                    <p className="mpt-desc">
                                      {movie.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
                <button
                  className="nav-btn nav-next"
                  onClick={handleNext}
                  disabled={currentPage >= totalPages - 1}
                >
                  ›
                </button>
              </div>
              <div className="pagination-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <div
                    key={i}
                    className={`dot ${i === currentPage ? "active" : ""}`}
                    onClick={() => {
                      if (i !== currentPage) {
                        goToPage(i, i > currentPage ? "right" : "left");
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MovieCard;
