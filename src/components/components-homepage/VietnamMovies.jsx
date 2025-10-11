import React from 'react';
import MovieCard from '../homepage/MovieCard';

function VietnamMovies() {
    const vietnamMovies = [
      {
        id: 21,
        title: 'Cô Ba Sài Gòn',
        subtitle: 'Nữ Hoàng Sài Gòn',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'HD',
        rating: '7.8',
        year: '2021',
        duration: '110 phút',
        genre: 'Hài, Lãng Mạn'
    },
     {
        id: 22,
        title: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh',
        subtitle: 'Tuổi Thơ Miền Tây',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'FHD',
        rating: '8.2',
        year: '2015',
        duration: '95 phút',
        genre: 'Gia Đình, Tâm Lý'
    },
     {
        id: 23,
        title: 'Hai Phượng',
        subtitle: 'Nữ Sát Thủ',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: '4K',
        rating: '7.5',
        year: '2019',
        duration: '125 phút',
        genre: 'Hành Động, Tâm Lý'
    },
     {
        id: 24,
        title: 'Song Lang',
        subtitle: 'Nghệ Sĩ Cải Lương',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'HD',
        rating: '8.0',
        year: '2018',
        duration: '105 phút',
        genre: 'Chính Kịch, Lãng Mạn'
    },
     {
        id: 25,
        title: 'Về Quê Ăn Tết',
        subtitle: 'Gia Đình Việt Nam',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'HD',
        rating: '7.2',
        year: '2020',
        duration: '100 phút',
        genre: 'Hài, Gia Đình'
    },
    {
        id: 26,
        title: 'Về Quê Ăn Tết',
        subtitle: 'Gia Đình Việt Nam',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'HD',
        rating: '7.2',
        year: '2020',
        duration: '100 phút',
        genre: 'Hài, Gia Đình'
    },
    {
        id: 27,
        title: 'Về Quê Ăn Tết',
        subtitle: 'Gia Đình Việt Nam',
        image: '/assets/img/anh-phim.webp',
        link: 'movie-link',
        video: '/assets/video/Download.mp4',
        episode: 'Full',
        quality: 'HD',
        rating: '7.2',
        year: '2020',
        duration: '100 phút',
        genre: 'Hài, Gia Đình'
    }
    ];

    return (
        <MovieCard 
            movies={vietnamMovies} 
            categoryTitle="Phim Việt Nam Mới" 
        />
    );
}

export default VietnamMovies;