import { useEffect, useState, useRef } from "react";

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
    <div
      style={{
        backgroundColor: "#191B24",
        padding: "100px 50px 50px 50px",
      }}
    >
      <div
        style={{
          marginBottom: "50px",
          paddingLeft: "100px",
          color: "#fff",
        }}
      >
        <h1>Top 10 phim bộ hôm nay</h1>
      </div>

      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeaveContainer}
        style={{
          display: "flex",
          gap: "20px",
          overflowX: "auto",
          overflowY: "hidden",
          scrollBehavior: isDragging ? "auto" : "smooth",
          scrollbarWidth: "none",
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
          paddingLeft: "100px",
          paddingBottom: "20px",
        }}
      >
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            onMouseEnter={(e) => handleMouseEnter(movie, e)}
            onMouseLeave={handleMouseLeave}
            style={{
              position: "relative",
              width: "250px",
              flexShrink: 0,
              cursor: "pointer",
              transition: "transform 0.3s ease",
            }}
          >
            <div
              style={{
                width: "250px",
                height: "350px",
                borderRadius: "20px",
                overflow: "hidden",
                clipPath:
                  index % 2 === 0
                    ? "polygon(94.239% 100%, 5.761% 100%, 5.761% 100%, 4.826% 99.95%, 3.94% 99.803%, 3.113% 99.569%, 2.358% 99.256%, 1.687% 98.87%, 1.111% 98.421%, .643% 97.915%, .294% 97.362%, .075% 96.768%, 0 96.142%, 0 3.858%, 0 3.858%, .087% 3.185%, .338% 2.552%, .737% 1.968%, 1.269% 1.442%, 1.92% .984%, 2.672% .602%, 3.512% .306%, 4.423% .105%, 5.391% .008%, 6.4% .024%, 94.879% 6.625%, 94.879% 6.625%, 95.731% 6.732%, 96.532% 6.919%, 97.272% 7.178%, 97.942% 7.503%, 98.533% 7.887%, 99.038% 8.323%, 99.445% 8.805%, 99.747% 9.326%, 99.935% 9.88%, 100% 10.459%, 100% 96.142%, 100% 96.142%, 99.925% 96.768%, 99.706% 97.362%, 99.357% 97.915%, 98.889% 98.421%, 98.313% 98.87%, 97.642% 99.256%, 96.887% 99.569%, 96.06% 99.803%, 95.174% 99.95%, 94.239% 100%)"
                    : "polygon(5.761% 100%, 94.239% 100%, 94.239% 100%, 95.174% 99.95%, 96.06% 99.803%, 96.887% 99.569%, 97.642% 99.256%, 98.313% 98.87%, 98.889% 98.421%, 99.357% 97.915%, 99.706% 97.362%, 99.925% 96.768%, 100% 96.142%, 100% 3.858%, 100% 3.858%, 99.913% 3.185%, 99.662% 2.552%, 99.263% 1.968%, 98.731% 1.442%, 98.08% .984%, 97.328% .602%, 96.488% .306%, 95.577% .105%, 94.609% .008%, 93.6% .024%, 5.121% 6.625%, 5.121% 6.625%, 4.269% 6.732%, 3.468% 6.919%, 2.728% 7.178%, 2.058% 7.503%, 1.467% 7.887%, .962% 8.323%, .555% 8.805%, .253% 9.326%, .065% 9.88%, 0 10.459%, 0 96.142%, 0 96.142%, .075% 96.768%, .294% 97.362%, .643% 97.915%, 1.111% 98.421%, 1.687% 98.87%, 2.358% 99.256%, 3.113% 99.569%, 3.94% 99.803%, 4.826% 99.95%, 5.761% 100%)",
              }}
            >
              <img
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.3s ease, filter 0.3s ease",
                  transform: "scale(1)",
                  filter: "none",
                  pointerEvents: "none",
                }}
                src={movie.imageSrc}
                alt={movie.titleVN}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  fontSize: "3.5em",
                  fontWeight: 800,
                  fontStyle: "italic",
                  background: "linear-gradient(39deg, #fecf59, #fff1cc)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  width: "95px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  userSelect: "none",
                }}
              >
                {movie.rating}
              </div>
              <div>
                <div
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "#fff",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "160px",
                  }}
                >
                  {movie.titleVN}
                </div>
                <div
                  style={{
                    color: "#9ca3af",
                    fontSize: ".9rem",
                    maxWidth: "160px",
                    lineHeight: 1.2,
                  }}
                >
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
          style={{
            position: "fixed",
            transform: "translate(-50%, -50%)",
            top: mousePosition.y,
            left: mousePosition.x,
            width: "350px",
            height: "438px",
            backgroundColor: "#1a1d29",
            borderRadius: "12px",
            overflow: "hidden",
            zIndex: 1000,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
            animation: "fadeIn 0.2s ease-in-out",
            pointerEvents: "none",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ position: "relative", height: "320px" }}>
            <video
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
              src={hoveredMovie.videoSrc} // Make sure you have a `videoSrc` field in your movie object
              autoPlay
              muted
              loop
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, #1a1d29 0%, rgba(26, 29, 41, 0.7) 70%, transparent 100%)",
              }}
            />

            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "12px",
              }}
            >
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  color: "#fff",
                  margin: "0 0 4px 0",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {hoveredMovie.titleVN}
              </h2>
              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "0.75rem",
                  marginBottom: "8px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {hoveredMovie.titleEng}
              </p>

              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                    padding: "6px 12px",
                    backgroundColor: "#fbbf24",
                    color: "#000",
                    fontWeight: 600,
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    transition: "background-color 0.2s",
                  }}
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
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    backgroundColor: "rgba(31, 41, 55, 0.8)",
                    color: "#fff",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                >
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
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    backgroundColor: "rgba(31, 41, 55, 0.8)",
                    color: "#fff",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                >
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

          <div style={{ padding: "12px", marginTop: "auto" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.7rem",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  padding: "2px 6px",
                  backgroundColor: "rgba(251, 191, 36, 0.2)",
                  color: "#fbbf24",
                  borderRadius: "3px",
                  border: "1px solid rgba(251, 191, 36, 0.3)",
                  fontWeight: 600,
                }}
              >
                {hoveredMovie.imdb}
              </span>
              <span
                style={{
                  padding: "2px 6px",
                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                  color: "#ef4444",
                  borderRadius: "3px",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  fontWeight: 600,
                }}
              >
                {hoveredMovie.ageRating}
              </span>
              <span style={{ color: "#9ca3af", fontSize: "0.65rem" }}>
                {hoveredMovie.year}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "4px",
                marginBottom: "8px",
              }}
            >
              {hoveredMovie.genres.slice(0, 3).map((genre, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: "3px 8px",
                    backgroundColor: "#1f2937",
                    color: "#d1d5db",
                    borderRadius: "9999px",
                    fontSize: "0.65rem",
                  }}
                >
                  {genre}
                </span>
              ))}
            </div>

            <p
              style={{
                color: "#d1d5db",
                lineHeight: 1.4,
                margin: 0,
                fontSize: "0.7rem",
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {hoveredMovie.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MoviesPhimTop;
