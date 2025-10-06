"use client";

import { useState, useEffect } from 'react';

function MovieCard({ movies, categoryTitle }) {
  const ITEMS_PER_PAGE = 5;
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [animationDirection, setAnimationDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const isValidMovies = Array.isArray(movies) && movies.length > 0;

  // Actions
  const watchMovie = (title, e) => {
    e.preventDefault();
    e.stopPropagation();
    alert(`Playing movie: ${title}`);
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
    
    const pages = Math.ceil((isValidMovies ? movies.length : 0) / ITEMS_PER_PAGE) || 1;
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
      goToPage(currentPage - 1, 'left');
    }
  };
  
  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      goToPage(currentPage + 1, 'right');
    }
  };

  useEffect(() => {
    const pages = Math.ceil((isValidMovies ? movies.length : 0) / ITEMS_PER_PAGE) || 1;
    setTotalPages(pages);
    setCurrentPage(0);
  }, [movies, isValidMovies]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentPage, totalPages]);

  if (!isValidMovies) {
    return <div className="text-white p-5">No movies available</div>;
  }

  return (
    <>
      <style>{`
        .movie-container {
          margin-bottom: 30px;
           background-color: #191b24;
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .collection {
          display: flex;
          flex-direction: column;
        }

        .row-topic-list {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding: 0 80px;
        }

        .info-list a {
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 14px;
          opacity: 0.8;
          transition: opacity 0.3s;
        }

        .info-list a:hover {
          opacity: 1;
        }

        .phim-list {
          position: relative;
          width: calc(20% - 24px);
          box-sizing: border-box;
          padding-right: 15px;
        }

        .phim-list.slide-in-right {
          animation: slideInFromRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .phim-list.slide-in-left {
          animation: slideInFromLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .phim1 {
          width: 250px;
          position: relative;
          border-radius: 8px;
          overflow: visible;
          background: #2a2a2a;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .phim1:hover {
          transform: scale(1.05);
          z-index: 10;
        }

        /* CSS-only popup */
        .phim1:hover .mpt-popup {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
          pointer-events: auto;
        }

        .phim-img {
          width: 100%;
          height: 280px;
          overflow: hidden;
          border-radius: 8px 8px 0 0;
          position: relative;
        }

        .phim-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .episode-badge,
        .quality-badge {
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

        .episode-badge {
          left: 10px;
        }

        .quality-badge {
          right: 10px;
        }

        .title-phim1 {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 15px;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          border-radius: 0 0 8px 8px;
        }

        .item-title-phim1 {
          font-size: 14px;
          font-weight: 600;
          margin: 0 0 4px 0;
          line-height: 1.2;
        }

        .item-title-phim1 a {
          color: white;
          text-decoration: none;
        }

        .item-title2-phim1 {
          font-size: 12px;
          font-weight: 400;
          opacity: 0.8;
          line-height: 1.2;
          margin: 4px 0 0 0;
        }

        .item-title2-phim1 a {
          color: #ccc;
          text-decoration: none;
        }

        .row-content-list {
          display: flex;
          justify-content: flex-start;
          overflow: visible;
          width: 100%;
          padding: 20px 20px 20px 100px;
          gap: 15px;
          position: relative;
          z-index: 1;
        }

        .row-content-list-wrapper {
          position: relative;
          overflow: visible;
          width: 100%;
          
        }

        .slider-container {
          position: relative;
          width: 100%;
          overflow: visible;
        }

        .row-content-list-inner {
          overflow: visible;
          width: 100%;
        }

        .nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 0, 0, 0.7);
          color: white;
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          font-size: 24px;
          cursor: pointer;
          z-index: 3;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
        }

        .nav-btn:hover:not(:disabled) {
          background: rgba(139, 92, 246, 0.9);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .nav-prev {
          left: 10px;
        }

        .nav-next {
          right: 10px;
        }

        .pagination-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 20px;
          margin-bottom: 10px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot:hover {
          background: rgba(255, 255, 255, 0.6);
          transform: scale(1.2);
        }

        .dot.active {
          background: #fff;
          transform: scale(1.3);
        }

        /* Pure CSS Popup with Video */
        .mpt-popup {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.95);
          width: 359px;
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
        .mpt-popup:hover {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
          pointer-events: auto;
        }

        .mpt-popup-image {
          position: relative;
          height: 300px;
          overflow: hidden;
          background: #000;
        }

        .mpt-popup-video-tag {
          width: 100%;
          height: 100%;
          object-fit: cover;
          background: #000;
        }

        .mpt-popup-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, #1a1d29 0%, rgba(26, 29, 41, 0.7) 70%, transparent 100%);
          pointer-events: none;
        }

        .mpt-popup-head {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 12px;
          z-index: 10;
        }

        .mpt-popup-title {
          font-size: 1.1rem;
          font-weight: bold;
          color: #fff;
          margin: 0 0 5px 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mpt-popup-subtitle {
          color: #d1d5db;
          font-size: 0.75rem;
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .mpt-btn-row {
          display: flex;
          gap: 4px;
        }

        .mpt-btn-primary {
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

        .mpt-btn-primary:hover {
          background-color: #f59e0b;
        }

        .mpt-btn-icon {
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

        .mpt-btn-icon:hover {
          background-color: rgba(31, 41, 55, 1);
        }

        .mpt-popup-body {
          padding: 12px;
          margin-top: auto;
        }

        .mpt-stats {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          margin-bottom: 5px;
        }

        .mpt-tag-imdb {
          padding: 2px 6px;
          background-color: rgba(251, 191, 36, 0.2);
          color: #fbbf24;
          border-radius: 3px;
          border: 1px solid rgba(251, 191, 36, 0.3);
          font-weight: 600;
        }

        .mpt-year {
          color: #9ca3af;
          font-size: 0.65rem;
        }

        .mpt-genres {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-bottom: 5px;
        }

        .mpt-genre-pill {
          padding: 3px 8px;
          background-color: #1f2937;
          color: #d1d5db;
          border-radius: 9999px;
          font-size: 0.65rem;
        }

        .mpt-desc {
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
      `}</style>
      
      <div className="movie-container">
        <div className="topics-list">
          <div className="collection">
            <div className="row-topic-list">
              <div className="intro-list">
                <h2 style={{ 
                  background: 'linear-gradient(235deg, rgb(255, 255, 255) 30%, rgb(103, 65, 150) 130%)', 
                  color: 'transparent', 
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text'
                }}>
                  {categoryTitle}
                </h2>
              </div>
              <div className="info-list">
                <a href="#">
                  <p style={{margin: 0}}>Xem chủ đề</p>
                  <span>›</span>
                </a>
              </div>
            </div>

            <div className="row-content-list-wrapper">
              <div className="slider-container">
                <button className="nav-btn nav-prev" onClick={handlePrev} disabled={currentPage === 0}>‹</button>
                <div className="row-content-list-inner">
                  <div className="row-content-list">
                    {movies.slice(currentPage * ITEMS_PER_PAGE, (currentPage + 1) * ITEMS_PER_PAGE).map((movie, index) => {
                      const animationClass = animationDirection === 'right' ? 'slide-in-right' : 
                                            animationDirection === 'left' ? 'slide-in-left' : '';
                      
                      return (
                        <div 
                          className={`phim-list ${animationClass}`}
                          key={movie.id ?? `${movie.title}-${index + currentPage * ITEMS_PER_PAGE}`}
                          style={{
                            animationDelay: `${index * 0.1}s`
                          }}
                        >
                          <div className="phim1">
                            <div className="phim-img">
                              <img src={movie.image} alt={movie.title} />
                              <div className="episode-badge">{movie.episode}</div>
                              <div className="quality-badge">{movie.quality}</div>
                            </div>
                            <div className="title-phim1">
                              <h4 className="item-title-phim1">
                                <a href={movie.link} title={movie.title}>{movie.title}</a>
                              </h4>
                              <h4 className="item-title2-phim1">
                                <a href={movie.link} title={movie.subtitle}>{movie.subtitle}</a>
                              </h4>
                            </div>

                            {/* CSS-only Popup with Video */}
                            <div className="mpt-popup">
                              <div className="mpt-popup-image">
                                {movie.video && (
                                  <video
                                    className="mpt-popup-video-tag"
                                    src={movie.video}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                  />
                                )}
                                <div className="mpt-popup-gradient" />

                                <div className="mpt-popup-head">
                                  <h2 className="mpt-popup-title">{movie.title}</h2>
                                  <p className="mpt-popup-subtitle">{movie.subtitle || ''}</p>
                                  <div className="mpt-btn-row">
                                    <button className="mpt-btn-primary" onClick={(e) => watchMovie(movie.title, e)}>
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                        <path d="M8 5v14l11-7L8 5z"></path>
                                      </svg>
                                      Xem
                                    </button>
                                    <button className="mpt-btn-icon" onClick={(e) => addToWishlist(movie.title, e)} title="Thích">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                                      </svg>
                                    </button>
                                    <button className="mpt-btn-icon" onClick={(e) => showDetails(movie.title, e)} title="Chi tiết">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </div>

                              <div className="mpt-popup-body">
                                <div className="mpt-stats">
                                  {movie.rating && <span className="mpt-tag-imdb">{movie.rating}</span>}
                                  {movie.year && <span className="mpt-year">{movie.year}</span>}
                                  {movie.duration && <span className="mpt-year">{movie.duration}</span>}
                                </div>

                                {movie.genre && (
                                  <div className="mpt-genres">
                                    {String(movie.genre).split(',').slice(0,3).map((g, idx) => (
                                      <span key={idx} className="mpt-genre-pill">{g.trim()}</span>
                                    ))}
                                  </div>
                                )}

                                {movie.description && (
                                  <p className="mpt-desc">{movie.description}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <button className="nav-btn nav-next" onClick={handleNext} disabled={currentPage >= totalPages - 1}>›</button>
              </div>
              <div className="pagination-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`dot ${i === currentPage ? 'active' : ''}`} 
                    onClick={() => {
                      if (i !== currentPage) {
                        goToPage(i, i > currentPage ? 'right' : 'left');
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