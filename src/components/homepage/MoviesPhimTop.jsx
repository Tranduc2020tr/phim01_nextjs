import { useEffect, useState, useRef } from "react";
import "./MoviesPhimTop.scss";

function MoviesPhimTop() {
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredElement, setHoveredElement] = useState(null);
  const [leaveTimeout, setLeaveTimeout] = useState(null);

  // Drag to scroll states
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollContainerRef = useRef(null);

  const movies = [
    {
      id: 1,
      rating: "1",
      titleVN: "Giông Tố",
      titleEng: "Tempest",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "8.2",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 9",
      genres: ["Hành Động", "Ly Kỳ", "Hình Sự"],
      description:
        "Một thám tử phải đối mặt với những bí ẩn đen tối và thế lực ngầm trong thành phố.",
    },
    {
      id: 2,
      rating: "2",
      titleVN: "Vương Lâm",
      titleEng: "King's Forest",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "8.5",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 9",
      genres: ["Hành Động", "Ly Kỳ", "Hình Sự"],
      description:
        "Một thám tử phải đối mặt với những bí ẩn đen tối và thế lực ngầm trong thành phố.",
    },
    {
      id: 3,
      rating: "3",
      titleVN: "Ngự Trù của Bảo Châu",
      titleEng: "Your Majesty",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "7.8",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 12",
      genres: ["Cổ Trang", "Chính Kịch", "Lãng Mạn"],
      description:
        "Chuyện tình vượt thời gian giữa hoàng tộc và thường dân trong bối cảnh cung đình xưa.",
    },
    {
      id: 4,
      rating: "4",
      titleVN: "Thế Giới Không Lối Thoát",
      titleEng: "Alice in Borderland",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "7.8",
      ageRating: "T18",
      year: "2020",
      season: "Phần 3",
      episode: "Tập 6",
      genres: ["Chính Kịch", "Hành Động", "Bi Án"],
      description:
        "Một nhóm bạn trẻ bị chuyển đến thế giới song song Tokyo, phải tham gia các trò chơi sinh tử để sinh tồn.",
    },
    {
      id: 5,
      rating: "5",
      titleVN: "Quý Cô Ẩn Danh",
      titleEng: "Ms. Incognito",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "8.0",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 2",
      genres: ["Hài", "Lãng Mạn", "Chính Kịch"],
      description:
        "Một nữ doanh nhân thành đạt phải che giấu danh tính để tìm kiếm tình yêu đích thực.",
    },
    {
      id: 6,
      rating: "6",
      titleVN: "Nữ Hoàng Lừa Đảo",
      titleEng: "Confidence Queen",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "7.6",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 8",
      genres: ["Hành Động", "Hài", "Tội Phạm"],
      description:
        "Câu chuyện về nữ lừa đảo tài ba và những phi vụ táo bạo trong thế giới ngầm.",
    },
    {
      id: 7,
      rating: "7",
      titleVN: "Quý Cô Ẩn Danh",
      titleEng: "Ms. Incognito",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "8.0",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 2",
      genres: ["Hài", "Lãng Mạn", "Chính Kịch"],
      description:
        "Một nữ doanh nhân thành đạt phải che giấu danh tính để tìm kiếm tình yêu đích thực.",
    },
    {
      id: 8,
      rating: "8",
      titleVN: "Quý Cô Ẩn Danh",
      titleEng: "Ms. Incognito",
      imageSrc: "/assets/img/vuonglam.jpg",
      videoSrc: "/assets/video/Download.mp4", // Added video source
      imdb: "8.0",
      ageRating: "T16",
      year: "2024",
      season: "Phần 1",
      episode: "Tập 2",
      genres: ["Hài", "Lãng Mạn", "Chính Kịch"],
      description:
        "Một nữ doanh nhân thành đạt phải che giấu danh tính để tìm kiếm tình yêu đích thực.",
    },
  ];

  const updatePopupPosition = (element) => {
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setMousePosition({ x: centerX, y: centerY });
  };

  const handleMouseEnter = (movie, e) => {
    if (isDragging) return; // Không hiển thị popup khi đang kéo

    // Clear any pending timeout
    if (leaveTimeout) {
      clearTimeout(leaveTimeout);
      setLeaveTimeout(null);
    }

    const element = e.currentTarget;
    setHoveredElement(element);
    updatePopupPosition(element);
    setHoveredMovie(movie);
  };

  const handleMouseLeave = () => {
    // Delay để popup không biến mất quá nhanh
    const timeout = setTimeout(() => {
      setHoveredMovie(null);
      setHoveredElement(null);
    }, 150);
    setLeaveTimeout(timeout);
  };

  // Drag to scroll handlers
  const handleMouseDown = (e) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
    scrollContainerRef.current.style.cursor = "grabbing";

    // Ẩn popup khi bắt đầu kéo
    if (hoveredMovie) {
      setHoveredMovie(null);
      setHoveredElement(null);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Tốc độ kéo x2
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  const handleMouseLeaveContainer = () => {
    if (isDragging) {
      setIsDragging(false);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.style.cursor = "grab";
      }
    }
  };

  useEffect(() => {
    if (!hoveredElement) return;

    const onScrollOrResize = () => updatePopupPosition(hoveredElement);

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    onScrollOrResize();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [hoveredElement]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (leaveTimeout) clearTimeout(leaveTimeout);
    };
  }, [leaveTimeout]);

  return (
    <div className="movies-phim-top">
      <div className="title-section">
        <h1>Top 10 phim bộ hôm nay</h1>
      </div>

      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeaveContainer}
        className={`scroll-container ${isDragging ? "dragging" : ""}`}
      >
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            onMouseEnter={(e) => handleMouseEnter(movie, e)}
            onMouseLeave={handleMouseLeave}
            className="movie-item"
          >
            <div className={`movie-image-container ${index % 2 === 0 ? "even" : "odd"}`}>
              <img
                src={movie.imageSrc}
                alt={movie.titleVN}
              />
            </div>

            <div className="movie-info">
              <div className="rating">
                {movie.rating}
              </div>
              <div className="title-section">
                <div className="title-vn">
                  {movie.titleVN}
                </div>
                <div className="title-eng">
                  {movie.titleEng}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hover Popup */}
      {hoveredMovie && !isDragging && (
        <div
          className="hover-popup"
          style={{
            top: mousePosition.y,
            left: mousePosition.x,
          }}
        >
          <div className="video-section">
            <video
              src={hoveredMovie.videoSrc}
              autoPlay
              muted
              loop
            />
            <div className="video-overlay" />

            <div className="video-info">
              <h2>
                {hoveredMovie.titleVN}
              </h2>
              <p>
                {hoveredMovie.titleEng}
              </p>

              <div className="action-buttons">
                <button className="play-button">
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
                <button className="icon-button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                <button className="icon-button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="popup-content">
            <div className="movie-tags">
              <span className="imdb-tag">
                {hoveredMovie.imdb}
              </span>
              <span className="age-tag">
                {hoveredMovie.ageRating}
              </span>
              <span className="year-tag">
                {hoveredMovie.year}
              </span>
            </div>

            <div className="genres">
              {hoveredMovie.genres.slice(0, 3).map((genre, idx) => (
                <span key={idx} className="genre-tag">
                  {genre}
                </span>
              ))}
            </div>

            <p className="description">
              {hoveredMovie.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MoviesPhimTop;
