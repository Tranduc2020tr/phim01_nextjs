import React from 'react';

import './CardMoney.css';
function CardMoney() {
    const MoviesMony = [
        {
            id: 1,
            name: 'Gói 1',
            price: '39.000 VND',
            time: '1 Tháng',
            desc: [
                'Tắt quảng cáo',
                'Xem phim chất lượng 720p',
                'Chat không cần chờ',
                'Sử dụng stickers và Gifs',
                'Tải lên ảnh đại diện của bạn',
                'Tên được gắn nhãn ROX',
                'Và nhiều tính năng cao cấp khác',
            ],
        },
        {
            id: 2,
            name: 'Gói 2',
            price: '189.000 VND',
            time: '6 Tháng',
            desc: [
                'Tắt quảng cáo',
                'Xem phim chất lượng 1080p',
                'Chat không cần chờ',
                'Sử dụng stickers và Gifs',
                'Tải lên ảnh đại diện của bạn',
                'Tên được gắn nhãn ROX',
            ],
        },
        {
            id: 3,
            name: 'Gói 3',
            price: '339.000 VND',
            time: '12 Tháng',
            desc: [
                'Tắt quảng cáo',
                'Xem phim chất lượng 2K, 4K',
                'Chat không cần chờ',
                'Sử dụng stickers và Gifs',
                'Tải lên ảnh đại diện của bạn',
                'Tên được gắn nhãn ROX',
            ],
        },
        // Các gói khác...
    ];

    return (
        <>
            <div className="container-CardMoney">
                <h1>Mua Gói Xem Phim Ngay Bây Giờ</h1>
                <div className="card-money">
                    {MoviesMony.map((movie) => (
                        <div key={movie.id} className="card-money-item">
                            <h2>{movie.name}</h2>
                            <p className="price">{movie.price}</p>
                            <p>{movie.time}</p>
                            {movie.desc.map((feature, index) => (
                                <p key={index}>{feature}</p>
                            ))}
                            <button>Mua Ngay</button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default CardMoney;
