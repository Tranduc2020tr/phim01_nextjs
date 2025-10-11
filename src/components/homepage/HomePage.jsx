"use client";

import React, { useState, useRef, useCallback } from "react";
import "./HomePage.css";
import ChineseMovies from "../components-homepage/ChineseMovies";
import VietnamMovies from "../components-homepage/VietnamMovies";
import USAMovies from "../components-homepage/USAMovies";
import MoviesPhim from "./MoviesPhim";
import MoviesPhimTop from "./MoviesPhimTop";
import ListPhimNhat from "../components-homepage/ListPhimNhat";
import CardMoney from "./CardMoney";

const HomePage = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const slideRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false); // State để chặn spam

    // Top phim data
    const topMovies = [
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
        {
            imageSrc: '/assets/img/vuonglam.jpg',
            titleVN: 'Tiên Nghịch',
            titleEng: 'Immortal Rebellion',
            rating: 4.5,
        },
    ];


    const items = [
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet..Lorem ipsum dolor, sit amet....", mota: "xin chào tất cả mọi người..." },
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet...", mota: "xin chào tất cả mọi người..." },
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet...", mota: "xin chào tất cả mọi người..." },
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet...", mota: "xin chào tất cả mọi người..." },
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet...", mota: "xin chào tất cả mọi người..." },
        { src: '/assets/img/anh1.jpg', img: '/assets/img/anh-phim.png', des: "Lorem ipsum dolor, sit amet...", mota: "xin chào tất cả mọi người..." },
    ];

    const nextItem = useCallback(() => {
        if (isAnimating) return;
        setIsAnimating(true);

        const itemsEl = slideRef.current.querySelectorAll(".item");
        slideRef.current.appendChild(itemsEl[0]);
        setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);

        setTimeout(() => {
            setIsAnimating(false);
        }, 500); // Chỉnh thời gian này cho khớp với CSS transition
    }, [isAnimating, items.length]);

    const prevItem = () => {
        if (isAnimating) return;
        setIsAnimating(true);

        const itemsEl = slideRef.current.querySelectorAll(".item");
        slideRef.current.prepend(itemsEl[itemsEl.length - 1]);
        setActiveIndex(
            (prevIndex) => (prevIndex - 1 + items.length) % items.length
        );

        setTimeout(() => {
            setIsAnimating(false);
        }, 500); // Chỉnh thời gian này cho khớp với CSS transition
    };

    // Hàm xử lý slide cho row-content-list



    return (

        <>
            <div className="body">
                <div className="container1">
                    <div className="slide" ref={slideRef}>
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className={`item ${activeIndex === index ? "active" : ""}`}
                                style={{ backgroundImage: `url(${item.src})` }}
                            >
                                <div className="content">
                                    <div className="name-img">
                                        <a href="/">
                                            <img src={item.img} alt={`item-${index}`} />
                                        </a>
                                    </div>
                                    <div className="hl-tags">
                                        <div className="tag-model1"><span>T18</span></div>
                                        <div className="tag-model"><span>2025</span></div>
                                        <div className="tag-model"><span>1h 50m</span></div>
                                    </div>
                                    <div className="des">{item.des}</div>
                                    <div className="mota">{item.mota}</div>
                                    <div className="touch">
                                        <div className="touch-play">
                                            <a href="/" className="button-play">
                                                <svg xmlns="http://www.w3.org/2000/svg" id="Filled" viewBox="0 0 24 24" width="24" height="24">
                                                    <path d="M20.492,7.969,10.954.975A5,5,0,0,0,3,5.005V19a4.994,4.994,0,0,0,7.954,4.03l9.538-6.994a5,5,0,0,0,0-8.062Z" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="button">
                        <button onClick={prevItem} disabled={isAnimating}>
                            <i className="fi fi-br-angle-left"></i>
                        </button>
                        <button onClick={nextItem} disabled={isAnimating}>
                            <i className="fi fi-br-angle-right"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="sspp-area">
                <div className="cards-row">
                    <div className="row-header">
                        <h3 className="category-name">Bạn đang quan tâm gì?</h3>
                    </div>
                    <div className="row-content">
                        <div className="toppic-list">
                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        Marvel
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        4K
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        Sitcom
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        Xuyên không
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        3d
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        Cổ trang
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>

                            <a href="/" className="row-topic" aria-label="Topic A">
                                <div className="intro">
                                    <div className="heading-intro">
                                        Khoa Học
                                    </div>
                                    <div className="info">
                                        <div className="button-info">
                                            <p>Xem chủ đề</p>
                                            <i className="fi fi-br-angle-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </a>



                        </div>
                        <ChineseMovies />
                        <USAMovies />
                        <VietnamMovies />

                        {/* List phim 3d */}



                    </div>
                </div>
            </div>

            <div className="container-baner3d">
                <MoviesPhim />
            </div>

            <div className="container-topphim">
                <MoviesPhimTop movies={topMovies} />
            </div>

            <div className="ListPhim">
                <ListPhimNhat />
            </div>

            <div className="CardMoney">
                <CardMoney />
            </div>

             <div className="ListPhim">
                <ListPhimNhat />
            </div>

             <div className="ListPhim">
                <ListPhimNhat />
            </div>
        </>

    );
};

export default HomePage;