import React, { useState, useEffect } from "react";
import MovieCard from "../homepage/MovieCard";

function VietnamMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/movies?category=Vietnam&limit=10');
        const data = await response.json();
        
        if (data.movies && data.movies.length > 0) {
          // Transform data để match với format cũ
          const transformedMovies = data.movies.map((movie) => ({
            id: movie._id,
            title: movie.title,
            subtitle: movie.subtitle,
            image: movie.image,
            link: movie.link,
            video: movie.video,
            videotrailer: movie.videotrailer,
            episode: movie.episode,
            quality: movie.quality,
            rating: movie.rating,
            year: movie.year,
            duration: movie.duration,
            genre: movie.genre,
          }));
          setMovies(transformedMovies);
        } else {
          // Fallback to mock data if no real data
          setMovies([
            {
              id: 21,
              title: "Cô Ba Sài Gòn",
              subtitle: "Nữ Hoàng Sài Gòn",
              image: "/assets/img/anh-phim.webp",
              link: "movie-link",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Full",
              quality: "HD",
              rating: "7.8",
              year: "2021",
              duration: "110 phút",
              genre: "Hài, Lãng Mạn",
            },
            {
              id: 22,
              title: "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
              subtitle: "Tuổi Thơ Miền Tây",
              image: "/assets/img/anh-phim.webp",
              link: "movie-link",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Full",
              quality: "FHD",
              rating: "8.2",
              year: "2015",
              duration: "95 phút",
              genre: "Gia Đình, Tâm Lý",
            },
            {
              id: 23,
              title: "Hai Phượng",
              subtitle: "Nữ Sát Thủ",
              image: "/assets/img/anh-phim.webp",
              link: "movie-link",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Full",
              quality: "4K",
              rating: "7.5",
              year: "2019",
              duration: "125 phút",
              genre: "Hành Động, Tâm Lý",
            },
            {
              id: 24,
              title: "Song Lang",
              subtitle: "Nghệ Sĩ Cải Lương",
              image: "/assets/img/anh-phim.webp",
              link: "movie-link",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Full",
              quality: "HD",
              rating: "8.0",
              year: "2018",
              duration: "105 phút",
              genre: "Chính Kịch, Lãng Mạn",
            },
            {
              id: 25,
              title: "Về Quê Ăn Tết",
              subtitle: "Gia Đình Việt Nam",
              image: "/assets/img/anh-phim.webp",
              link: "movie-link",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Full",
              quality: "HD",
              rating: "7.2",
              year: "2020",
              duration: "100 phút",
              genre: "Hài, Gia Đình",
            }
          ]);
        }
      } catch (err) {
        console.error('Error fetching Vietnam movies:', err);
        setError(err.message);
        // Fallback to mock data on error
        setMovies([
          {
            id: 21,
            title: "Cô Ba Sài Gòn",
            subtitle: "Nữ Hoàng Sài Gòn",
            image: "/assets/img/anh-phim.webp",
            link: "movie-link",
            video: "/assets/video/Download.mp4",
            videotrailer: "/assets/video/Download.mp4",
            episode: "Full",
            quality: "HD",
            rating: "7.8",
            year: "2021",
            duration: "110 phút",
            genre: "Hài, Lãng Mạn",
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <div className="loading-container"><div className="loading-text">Đang tải phim Việt Nam...</div></div>;
  }

  if (error) {
    console.error('VietnamMovies error:', error);
  }

  return <MovieCard movies={movies} categoryTitle="Phim Việt Nam Mới" />;
}

export default VietnamMovies;
