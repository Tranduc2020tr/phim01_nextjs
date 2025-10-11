import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../lib/config/db.js';
import Movie from '../../../lib/models/movie.js';

// GET - Lấy danh sách phim
export async function GET(request: NextRequest) {
    try {
        await connectDB();
        
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const genre = searchParams.get('genre');
        const year = searchParams.get('year');
        const status = searchParams.get('status');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const search = searchParams.get('search');
        
        // Xây dựng query filter
        const filter: any = {};
        
        if (category) filter.category = category;
        if (genre) filter.genre = new RegExp(genre, 'i');
        if (year) filter.year = year;
        if (status) filter.status = status;
        
        if (search) {
            filter.$or = [
                { title: new RegExp(search, 'i') },
                { director: new RegExp(search, 'i') },
                { genre: new RegExp(search, 'i') }
            ];
        }
        
        // Tính toán pagination
        const skip = (page - 1) * limit;
        
        // Lấy dữ liệu
        const movies = await Movie.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
            
        const total = await Movie.countDocuments(filter);
        
        return NextResponse.json({
            movies,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
        
    } catch (error) {
        console.error('Lỗi lấy danh sách phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi lấy danh sách phim' },
            { status: 500 }
        );
    }
}

// POST - Tạo phim mới (không có file upload)
export async function POST(request: NextRequest) {
    try {
        await connectDB();
        
        const body = await request.json();
        
        const {
            title,
            subtitle,
            image,
            video,
            episode,
            quality,
            rating,
            year,
            duration,
            genre,
            category,
            director,
            description,
            cast,
            tags
        } = body;
        
        if (!title || !year || !duration || !genre) {
            return NextResponse.json(
                { error: 'Thiếu thông tin bắt buộc' },
                { status: 400 }
            );
        }
        
        const movie = new Movie({
            title,
            subtitle,
            image: image || '/assets/img/anh-phim.webp',
            video: video || '/assets/video/Download.mp4',
            episode: episode || 'Full',
            quality: quality || 'HD',
            rating: rating || '0.0',
            year,
            duration,
            genre,
            category: category || 'USA',
            director,
            description,
            cast: cast || [],
            tags: tags || [],
            status: 'Hoạt động'
        });
        
        await movie.save();
        
        return NextResponse.json(
            { 
                message: 'Tạo phim thành công',
                movie 
            },
            { status: 201 }
        );
        
    } catch (error) {
        console.error('Lỗi tạo phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi tạo phim' },
            { status: 500 }
        );
    }
}
