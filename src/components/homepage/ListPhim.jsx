"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function ListPhim({ movies, categoryTitle }) {
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [animationDirection, setAnimationDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const router = useRouter();

  const isValidMovies = Array.isArray(movies) && movies.length > 0;

  // Actions
  const watchMovie = (movie, e) => {
    e.preventDefault();
    e.stopPropagation();

    // Tạo slug (chuyển không dấu, gạch ngang)
    const slug = movie.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    // Chuyển hướng đến trang chi tiết phim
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
    return <div className="error-message">No movies available</div>;
  }

  return (
    <>
      <style>{`
        .movie-wrapper {
          margin-bottom: 30px;
          background-color: #191B24;
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .movie-category {
          display: flex;
          flex-direction: column;
        }

        .category-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding: 0 80px;
        }

        .category-title a {
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          opacity: 0.8;
          transition: opacity 0.3s;
        }

        .category-title a:hover {
          opacity: 1;
        }

        .movie-item {
          position: relative;
          width: calc(16.66% - 24px);
          box-sizing: border-box;
          padding-right: 15px;
        }

        .movie-item.slide-in-right {
          animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .movie-item.slide-in-left {
          animation: slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .movie-card {
          width: 250px;
          position: relative;
          border-radius: 8px;
          overflow: visible;
          background: #2a2a2a;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .movie-card:hover {
          transform: scale(1.05);
          z-index: 10;
        }

        /* CSS-only popup */
        .movie-card:hover .movie-popup {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
          pointer-events: auto;
        }

        .movie-img {
          width: 100%;
          height: 280px;
          overflow: hidden;
          border-radius: 8px 8px 0 0;
          position: relative;
        }

        .movie-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .badge-episode,
        .badge-quality {
          position: absolute;
          top: 10px;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: bold;
          z-index: 2;
        }

        .badge-episode {
          left: 10px;
        }

        .badge-quality {
          right: 10px;
        }

        .movie-title {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 15px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          border-radius: 0 0 8px 8px;
        }

        .movie-title h4 {
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 4px 0;
          line-height: 1.2;
        }

        .movie-title a {
          color: white;
          text-decoration: none;
        }

        .movie-subtitle {
          font-size: 12px;
          font-weight: 400;
          opacity: 0.8;
          line-height: 1.2;
          margin: 4px 0 0 0;
        }

        .movie-subtitle a {
          color: #ccc;
          text-decoration: none;
        }

        .movie-list-wrapper {
          display: flex;
          justify-content: flex-start;
          overflow: visible;
          width: 100%;
          padding: 20px 20px 120px 20px;
          gap: 15px;
          position: relative;
          z-index: 1;
        }

        .movie-slider-container {
          position: relative;
          width: 100%;
          overflow: visible;
        }

        /* Pure CSS Popup with Video */
        .movie-popup {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.95);
          width: 360px;
          height: 400px;
          background-color: #1a1d29;
          border-radius: 12px;
          overflow: hidden;
          z-index: 1000;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        /* Keep popup visible when hovering over it */
        .movie-popup:hover {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
          pointer-events: auto;
        }

        .movie-popup-image {
          position: relative;
          height: 300px;
          overflow: hidden;
          background: #000;
        }

        .movie-popup-video-tag {
          width: 100%;
          height: 100%;
          object-fit: cover;
          background: #000;
        }

        .movie-popup-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, #1a1d29 0%, rgba(26, 29, 41, 0.7) 70%, transparent 100%);
          pointer-events: none;
        }

        .movie-popup-head {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 12px;
          z-index: 10;
        }

        .movie-popup-title {
          font-size: 1.1rem;
          font-weight: bold;
          color: #fff;
          margin: 0 0 5px 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .movie-popup-subtitle {
          color: #d1d5db;
          font-size: 0.75rem;
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .movie-btn-row {
          display: flex;
          gap: 4px;
        }

        .movie-btn-primary {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 12px;
          background-color: #fbbf24;
          color: #000;
          font-weight: 600;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          font-size: 0.75rem;
          transition: background-color 0.2s;
        }

        .movie-btn-primary:hover {
          background-color: #f59e0b;
        }

        .movie-btn-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          background-color: rgba(31, 41, 55, 0.8);
          color: #fff;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .movie-btn-icon:hover {
          background-color: rgba(31, 41, 55, 1);
        }

        .movie-popup-body {
          padding: 12px;
          margin-top: auto;
        }

        .movie-stats {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          margin-bottom: 5px;
        }

        .movie-tag-imdb {
          padding: 2px 6px;
          background-color: rgba(251, 191, 36, 0.2);
          color: #fbbf24;
          border-radius: 3px;
          border: 1px solid rgba(251, 191, 36, 0.3);
          font-weight: 600;
        }

        .movie-year {
          color: #9ca3af;
          font-size: 0.65rem;
        }

        .movie-genres {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-bottom: 5px;
        }

        .movie-genre-pill {
          padding: 3px 8px;
          background-color: #1f2937;
          color: #d1d5db;
          border-radius: 9999px;
          font-size: 0.65rem;
        }

        .movie-desc {
          color: #d1d5db;
          line-height: 1.4;
          margin: 0;
          font-size: 0.7rem;
          overflow: hidden;
          display: -webkit-box;
          line-clamp: 2;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
          .movie-list{
            display: flex;
  justify-content: flex-start;
  overflow: visible;
  transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
  width: 100%;
  padding: 20px 20px 20px 100px;
  gap: 15px;
          }
      `}</style>

      <div className="movie-wrapper">
        <div className="movie-category">
          <div className="category-header">
            <div className="category-title">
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
            <div className="category-title">
              <a href="#">
                <p style={{ margin: 0 }}>Xem chủ đề</p>
                <span>›</span>
              </a>
            </div>
          </div>

          <div className="movie-list-wrapper">
            <div className="movie-slider-container">
              <button
                className="nav-btn nav-prev"
                onClick={handlePrev}
                disabled={currentPage === 0}
              >
                ‹
              </button>
              <div className="movie-list-wrapper-inner">
                <div className="movie-list">
                  {movies
                    .slice(
                      currentPage * ITEMS_PER_PAGE,
                      (currentPage + 1) * ITEMS_PER_PAGE,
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
                          className={`movie-item ${animationClass}`}
                          key={
                            movie.id ??
                            `${movie.title}-${index + currentPage * ITEMS_PER_PAGE}`
                          }
                          style={{
                            animationDelay: `${index * 0.1}s`,
                          }}
                        >
                          <div className="movie-card">
                            <div className="movie-img">
                              <img src={movie.image} alt={movie.title} />
                              <div className="badge-episode">
                                {movie.episode}
                              </div>
                              <div className="badge-quality">
                                {movie.quality}
                              </div>
                            </div>
                            <div className="movie-title">
                              <h4>
                                <a href={movie.link} title={movie.title}>
                                  {movie.title}
                                </a>
                              </h4>
                              <h4 className="movie-subtitle">
                                <a href={movie.link} title={movie.subtitle}>
                                  {movie.subtitle}
                                </a>
                              </h4>
                            </div>

                            {/* CSS-only Popup with Video */}
                            <div className="movie-popup">
                              <div className="movie-popup-image">
                                {movie.video && (
                                  <video
                                    className="movie-popup-video-tag"
                                    src={movie.video}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                  />
                                )}
                                <div className="movie-popup-gradient" />

                                <div className="movie-popup-head">
                                  <h2 className="movie-popup-title">
                                    {movie.title}
                                  </h2>
                                  <p className="movie-popup-subtitle">
                                    {movie.subtitle || ""}
                                  </p>
                                  <div className="movie-btn-row">
                                    <button
                                      className="movie-btn-primary"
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
                                      className="movie-btn-icon"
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
                                      className="movie-btn-icon"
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

                              <div className="movie-popup-body">
                                <div className="movie-stats">
                                  {movie.rating && (
                                    <span className="movie-tag-imdb">
                                      {movie.rating}
                                    </span>
                                  )}
                                  {movie.year && (
                                    <span className="movie-year">
                                      {movie.year}
                                    </span>
                                  )}
                                  {movie.duration && (
                                    <span className="movie-year">
                                      {movie.duration}
                                    </span>
                                  )}
                                </div>

                                {movie.genre && (
                                  <div className="movie-genres">
                                    {String(movie.genre)
                                      .split(",")
                                      .slice(0, 3)
                                      .map((g, idx) => (
                                        <span
                                          key={idx}
                                          className="movie-genre-pill"
                                        >
                                          {g.trim()}
                                        </span>
                                      ))}
                                  </div>
                                )}

                                {movie.description && (
                                  <p className="movie-desc">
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
          </div>
        </div>
      </div>
    </>
  );
}

export default ListPhim;
