import React, { useState, useEffect } from "react";
import MovieCard from "../homepage/MovieCard";

function ChineseMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/movies?category=China&limit=10');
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
              id: 1,
              title: "The Untamed",
              subtitle: "The Untamed Love Story",
              image: "/assets/img/anh-phim.webp",
              link: "#",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Tập 1",
              quality: "HD",
              rating: "8.9",
              year: "2019",
              duration: "45 phút",
              genre: "Cổ Trang, Tình Cảm",
            },
            {
              id: 2,
              title: "Ashes of Love",
              subtitle: "Ashes of Love Romance",
              image: "/assets/img/anh-phim.webp",
              link: "#",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Tập 2",
              quality: "HD",
              rating: "8.7",
              year: "2018",
              duration: "50 phút",
              genre: "Tiên Hiệp, Tình Cảm",
            },
            {
              id: 3,
              title: "Eternal Love",
              subtitle: "Eternal Love Story",
              image: "/assets/img/anh-phim.webp",
              link: "#",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Tập 3",
              quality: "FHD",
              rating: "9.1",
              year: "2017",
              duration: "55 phút",
              genre: "Tiên Hiệp, Huyền Bí",
            },
            {
              id: 4,
              title: "Three Lives Three Worlds",
              subtitle: "Ten Miles of Peach Blossoms",
              image: "/assets/img/anh-phim.webp",
              link: "#",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Tập 4",
              quality: "HD",
              rating: "8.8",
              year: "2017",
              duration: "48 phút",
              genre: "Tiên Hiệp, Tình Cảm",
            },
            {
              id: 5,
              title: "The Longest Day in Chang'an",
              subtitle: "长安十二时辰",
              image: "/assets/img/anh-phim.webp",
              link: "#",
              video: "/assets/video/Download.mp4",
              videotrailer: "/assets/video/Download.mp4",
              episode: "Tập 5",
              quality: "FHD",
              rating: "8.5",
              year: "2019",
              duration: "60 phút",
              genre: "Cổ Trang, Hành Động",
            }
          ]);
        }
      } catch (err) {
        console.error('Error fetching Chinese movies:', err);
        setError(err.message);
        // Fallback to mock data on error
        setMovies([
          {
            id: 1,
            title: "The Untamed",
            subtitle: "The Untamed Love Story",
            image: "/assets/img/anh-phim.webp",
            link: "#",
            video: "/assets/video/Download.mp4",
            videotrailer: "/assets/video/Download.mp4",
            episode: "Tập 1",
            quality: "HD",
            rating: "8.9",
            year: "2019",
            duration: "45 phút",
            genre: "Cổ Trang, Tình Cảm",
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return <div className="loading-container"><div className="loading-text">Đang tải phim Trung Quốc...</div></div>;
  }

  if (error) {
    console.error('ChineseMovies error:', error);
  }

  return <MovieCard movies={movies} categoryTitle="Phim Trung Quốc" />;
}

export default ChineseMovies;
