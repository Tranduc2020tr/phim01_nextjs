import React from 'react';
import MovieCard from '../homepage/MovieCard';

function ChineseMovies() {
    const chineseMovies = [
        {
            id: 1,
            title: 'The Untamed',
            subtitle: 'The Untamed Love Story',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 1',
            quality: 'HD',
            rating: '8.9',
            year: '2019',
            duration: '45 phút',
            genre: 'Cổ Trang, Tình Cảm'
        },
        {
            id: 2,
            title: 'Ashes of Love',
            subtitle: 'Ashes of Love Romance',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 2',
            quality: 'HD',
            rating: '8.7',
            year: '2018',
            duration: '50 phút',
            genre: 'Tiên Hiệp, Tình Cảm'
        },
        {
            id: 3,
            title: 'Eternal Love',
            subtitle: 'Eternal Love Story',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 3',
            quality: 'FHD',
            rating: '9.1',
            year: '2017',
            duration: '55 phút',
            genre: 'Tiên Hiệp, Huyền Bí'
        },
        {
            id: 4,
            title: 'Three Lives Three Worlds',
            subtitle: 'Ten Miles of Peach Blossoms',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 4',
            quality: 'HD',
            rating: '8.8',
            year: '2017',
            duration: '48 phút',
            genre: 'Tiên Hiệp, Tình Cảm'
        },
        {
            id: 5,
            title: 'The Longest Day in Chang\'an',
            subtitle: '长安十二时辰',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 5',
            quality: 'FHD',
            rating: '8.5',
            year: '2019',
            duration: '60 phút',
            genre: 'Cổ Trang, Hành Động'
        },
        {
            id: 6,
            title: 'Story of Yanxi Palace',
            subtitle: '延禧攻略',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 6',
            quality: 'HD',
            rating: '8.6',
            year: '2018',
            duration: '52 phút',
            genre: 'Cổ Trang, Tình Cảm'
        }, {
            id: 7,
            title: 'Nirvana in Fire',
            subtitle: '琅琊榜',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 7',
            quality: 'HD',
            rating: '9.3',
            year: '2015',
            duration: '45 phút',
            genre: 'Cổ Trang, Chính Kịch'
        }, {
            id: 8,
            title: 'The Story of Minglan',
            subtitle: '知否知否应是绿肥红瘦',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 8',
            quality: 'FHD',
            rating: '8.8',
            year: '2018',
            duration: '50 phút',
            genre: 'Cổ Trang, Lãng Mạn'
        },
         {
            id: 9,
            title: 'Joy of Life',
            subtitle: '庆余年',
            image: '/assets/img/anh-phim.webp',
            link: '#',
            video: '/assets/video/Download.mp4',
            episode: 'Tập 9',
            quality: 'HD',
            rating: '8.7',
            year: '2019',
            duration: '48 phút',
            genre: 'Cổ Trang, Hài Hước'
        }
        
        
    ];

    return (
        <MovieCard movies={chineseMovies} categoryTitle="Phim Trung Quốc" />
    );
}

export default ChineseMovies;