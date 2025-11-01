"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import "./page.scss";
import Header from "../../../components/layout/header/header";
import Footer from "../../../components/layout/footer/Footer";

interface Movie {
  _id: string;
  title: string;
  subtitle?: string;
  image: string;
  video: string;
  videotrailer: string;
  dailymotion_video_id?: string;
  dailymotion_video_url?: string;
  dailymotion_iframe?: string;
  episode: string;
  quality: string;
  year: string;
  duration: string;
  genre: string;
  category: string;
  director?: string;
  description?: string;
  rating: string;
  views: number;
  cast?: string[];
}

export default function Page(): JSX.Element {
  const params = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [relatedMovies, setRelatedMovies] = useState<Movie[]>([]);

  useEffect(() => {
    if (params.slugAndId) {
      fetchMovieDetails();
    }
  }, [params.slugAndId]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      // Parse slugAndId để lấy movie ID
      const slugAndId = params.slugAndId as string;
      const movieId = slugAndId.split('.').pop(); // Lấy phần sau dấu chấm

      if (!movieId) {
        throw new Error("Invalid movie ID");
      }

      // Fetch movie details
      const response = await fetch(`/api/movies/${movieId}`);
      const result = await response.json() as { success: boolean; data: Movie; error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Failed to fetch movie");
      }

      setMovie(result.data);

      // Fetch related movies (same category)
      await fetchRelatedMovies(result.data.category, movieId);

    } catch (err) {
      console.error("Error fetching movie:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedMovies = async (category: string, excludeId: string) => {
    try {
      const response = await fetch(`/api/movies?category=${category}&limit=4`);
      const result = await response.json() as { movies: Movie[] };

      if (response.ok && result.movies) {
        // Filter out current movie
        const filtered = result.movies.filter((m: Movie) => m._id !== excludeId);
        setRelatedMovies(filtered.slice(0, 4));
      }
    } catch (err) {
      console.error("Error fetching related movies:", err);
    }
  };

  const getVideoSource = () => {
    if (!movie) return "";

    // Ưu tiên Dailymotion iframe nếu có (đã có full HTML)
    if (movie.dailymotion_iframe) {
      return movie.dailymotion_iframe;
    }

    // Fallback về Dailymotion video ID
    if (movie.dailymotion_video_id) {
      return `https://geo.dailymotion.com/player.html?video=${movie.dailymotion_video_id}`;
    }

    // Fallback về Dailymotion video URL
    if (movie.dailymotion_video_url) {
      return movie.dailymotion_video_url;
    }

    // Fallback về video local
    return movie.video;
  };

  const renderVideoPlayer = () => {
    if (!movie) return null;

    // Nếu có Dailymotion iframe (full HTML), render trực tiếp
    if (movie.dailymotion_iframe) {
      return (
        <div
          dangerouslySetInnerHTML={{ __html: movie.dailymotion_iframe }}
        />
      );
    }

    // Nếu có Dailymotion video ID hoặc URL, tạo iframe
    if (movie.dailymotion_video_id || movie.dailymotion_video_url) {
      return (
        <iframe
          src={getVideoSource()}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            left: 0,
            top: 0,
            overflow: "hidden",
            border: "none",
          }}
          allowFullScreen
          title={`${movie.title} - Dailymotion Video Player`}
          allow="web-share"
        />
      );
    }

    // Fallback về video HTML5 local
    return (
      <video
        src={movie.video}
        controls
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          left: 0,
          top: 0,
          objectFit: "cover",
        }}
      >
        Trình duyệt của bạn không hỗ trợ video.
      </video>
    );
  };

  const formatGenre = (genre: string) => {
    return genre.split(',').map(g => g.trim());
  };

  if (loading) {
    return (
      <div className="container">
        <div className="header">
          <Header />
        </div>
        <div className="main">
          <div className="loading-container">
            <div className="loading-text">Đang tải thông tin phim...</div>
          </div>
        </div>
        <div className="footer">
          <Footer />
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container">
        <div className="header">
          <Header />
        </div>
        <div className="main">
          <div className="error-container">
            <div className="error-text">
              {error || "Không tìm thấy phim"}
            </div>
            <button onClick={fetchMovieDetails} className="retry-button">
              Thử lại
            </button>
          </div>
        </div>
        <div className="footer">
          <Footer />
        </div>
      </div>
    );
  }
  return (
    <div className="container">
      <div className="header">
        <Header />
      </div>

      <div className="main">
        <div className="container-video">
          <div className="info-video">
            <h1>Xem phim {movie.title}</h1>
          </div>

          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
            }}
          >
            {renderVideoPlayer()}
          </div>
        </div>

        <div className="wc-main">
          <div className="wc-main-left">
            <div className="wc-img">
              <img src={movie.image} alt={movie.title} />
            </div>
            <div className="wc-main-left-top-right-info">
              <h3>{movie.title}</h3>
              {movie.subtitle && <p>{movie.subtitle}</p>}
              <div className="flex-item">
                <p>{movie.quality}</p>
                <p>{movie.episode}</p>
                <p>{movie.year}</p>
                <p>{movie.duration}</p>
              </div>

              <div className="flex-item">
                {formatGenre(movie.genre).map((g, index) => (
                  <p key={index}>{g}</p>
                ))}
              </div>

              {movie.director && (
                <div className="flex-item">
                  <p><strong>Đạo diễn:</strong> {movie.director}</p>
                </div>
              )}

              <div className="flex-item">
                <p><strong>Lượt xem:</strong> {movie.views?.toLocaleString() || 0}</p>
                <p><strong>Đánh giá:</strong> ⭐ {movie.rating}</p>
              </div>
            </div>

            {movie.description && (
              <div className="info-mota">
                <h4>Mô tả</h4>
                <p>{movie.description}</p>
              </div>
            )}

            {movie.cast && movie.cast.length > 0 && (
              <div className="info-mota">
                <h4>Diễn viên</h4>
                <p>{movie.cast.join(", ")}</p>
              </div>
            )}




            <div className="wc-main-bottom">
              <div className="wc-main-bottom-left">
                <div className="icon1">
                <i className="fa-solid fa-bars-staggered"></i>
                </div>
                <h2>Phần 1</h2>
              </div>

              <div className="wc-main-bottom-bottom">
                <div className="tap">
                  <a href="" className="item">
                    <div className="info">
                      <div className="play_bottom">
                      <i className="fa-solid fa-play"></i>
                      </div>
                      <div className="name">
                        <h3>Tâp 1</h3>
                      </div>
                    </div>
                  </a>
                </div>
              </div>

            </div>

          </div>




          <div className="wc-main-right">
            <div className="chlid-header">
              <h1>Đề xuất cho bạn</h1>
            </div>
            {relatedMovies.length > 0 ? (
              relatedMovies.map((relatedMovie, index) => (
                <div key={relatedMovie._id} className="wc-main-right1">
                  <div className="movies-wc">
                    <div className="wc-img1">
                      <img src={relatedMovie.image} alt={relatedMovie.title} />
                    </div>
                    <div className="movies-wc-info">
                      <a href={`/moviesphim/${relatedMovie.title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")}.${relatedMovie._id}`}>
                        {relatedMovie.title}
                      </a>
                      {relatedMovie.subtitle && <p>{relatedMovie.subtitle}</p>}
                      <div className="flex-items-wc">
                        <p>{relatedMovie.quality}</p>
                        <p>{relatedMovie.year}</p>
                        <p>⭐ {relatedMovie.rating}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="wc-main-right1">
                <div className="movies-wc">
                  <div className="wc-img">
                    <img src="/assets/img/anh-phim.webp" alt="No related movies" />
                  </div>
                  <div className="movies-wc-info">
                    <p>Không có phim liên quan</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}




