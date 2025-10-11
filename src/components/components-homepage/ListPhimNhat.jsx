import React from 'react';
import ListPhim from '../homepage/ListPhim';


function ListPhimNhat() {
    const ListPhimNhat = [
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
        },
        {
            id: 13,
            title: 'The Dark Knight',
            subtitle: 'Why So Serious?',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: 'FHD',
            rating: '9.0',
            year: '2008',
            duration: '152 phút',
            genre: 'Hành Động, Tội Phạm'
        },
        {
            id: 14,
            title: 'Spider-Man: No Way Home',
            subtitle: 'Homecoming Finale',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: '4K',
            rating: '8.7',
            year: '2021',
            duration: '148 phút',
            genre: 'Hành Động, Siêu Anh Hùng'
        },
        {
            id: 15,
            title: 'Interstellar',
            subtitle: 'Beyond the Stars',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: 'FHD',
            rating: '8.6',
            year: '2014',
            duration: '169 phút',
            genre: 'Khoa Học, Tâm Lý'
        },
        {
            id: 16,
            title: 'The Dark Knight',
            subtitle: 'Why So Serious?',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: 'FHD',
            rating: '9.0',
            year: '2008',
            duration: '152 phút',
            genre: 'Hành Động, Tội Phạm'
        },
         {
            id: 17,
            title: 'The Dark Knight',
            subtitle: 'Why So Serious?',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: 'FHD',
            rating: '9.0',
            year: '2008',
            duration: '152 phút',
            genre: 'Hành Động, Tội Phạm'
        },
         {
            id: 18,
            title: 'The Dark Knight',
            subtitle: 'Why So Serious?',
            image: '/assets/img/anh-phim.webp',
            link: 'movie-link',
            video: '/assets/video/Download.mp4',
            episode: 'Full',
            quality: 'FHD',
            rating: '9.0',
            year: '2008',
            duration: '152 phút',
            genre: 'Hành Động, Tội Phạm'
        },
    ];

    return (
        <ListPhim 
            movies={ListPhimNhat} 
            categoryTitle="Phim Mỹ Mới" 
        />
    );
}

export default ListPhimNhat;