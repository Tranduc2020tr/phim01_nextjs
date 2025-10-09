import React, { useState, useEffect } from 'react';
import MovieCard from '../homepage/MovieCard';

function USAMovies() {
    const [usaMovies, setUsaMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUSAMovies();
    }, []);

    const fetchUSAMovies = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/movies?category=USA&limit=6');
            
            if (!response.ok) {
                throw new Error('Lỗi khi tải danh sách phim');
            }
            
            const data = await response.json();
            
            // Transform data để match với format cũ
            const transformedMovies = data.movies.map(movie => ({
                id: movie._id,
                title: movie.title,
                subtitle: movie.subtitle,
                image: movie.image,
                link: movie.link,
                video: movie.video,
                episode: movie.episode,
                quality: movie.quality,
                rating: movie.rating,
                year: movie.year,
                duration: movie.duration,
                genre: movie.genre
            }));
            
            setUsaMovies(transformedMovies);
        } catch (err) {
            console.error('Lỗi fetch phim Mỹ:', err);
            setError(err.message);
            
            // Fallback data nếu API lỗi
            setUsaMovies([
                {
                    id: 11,
                    title: 'Avengers: Endgame',
                    subtitle: 'Earth\'s Mightiest Heroes',
                    image: '/assets/img/anh-phim.webp',
                    link: 'movie-link',
                    video: '/assets/video/Download.mp4',
                    episode: 'Full',
                    quality: '4K',
                    rating: '8.4',
                    year: '2019',
                    duration: '181 phút',
                    genre: 'Hành Động, Phiêu Lưu'
                },
                {
                    id: 12,
                    title: 'Inception',
                    subtitle: 'A Dream Within a Dream',
                    image: '/assets/img/anh-phim.webp',
                    link: 'movie-link',
                    video: '/assets/video/Download.mp4',
                    episode: 'Full',
                    quality: 'HD',
                    rating: '8.8',
                    year: '2010',
                    duration: '148 phút',
                    genre: 'Khoa Học, Tâm Lý'
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-text">Đang tải phim Mỹ...</div>
            </div>
        );
    }

    if (error && usaMovies.length === 0) {
        return (
            <div className="error-container">
                <div className="error-text">Lỗi: {error}</div>
                <button onClick={fetchUSAMovies} className="retry-button">
                    Thử lại
                </button>
            </div>
        );
    }

    return (
        <MovieCard 
            movies={usaMovies} 
            categoryTitle="Phim Mỹ Mới" 
        />
    );
}

export default USAMovies;