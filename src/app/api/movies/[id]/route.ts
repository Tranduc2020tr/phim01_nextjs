import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/config/db.js';
import Movie from '../../../../lib/models/movie.js';
import mongoose from 'mongoose';

// GET - Lấy thông tin phim theo ID
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();
        
        const { id } = params;
        
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: 'ID phim không hợp lệ' },
                { status: 400 }
            );
        }
        
        const movie = await Movie.findById(id);
        
        if (!movie) {
            return NextResponse.json(
                { error: 'Không tìm thấy phim' },
                { status: 404 }
            );
        }
        
        // Tăng lượt xem
        movie.views += 1;
        await movie.save();
        
        return NextResponse.json({ movie });
        
    } catch (error) {
        console.error('Lỗi lấy thông tin phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi lấy thông tin phim' },
            { status: 500 }
        );
    }
}

// PUT - Cập nhật phim
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();
        
        const { id } = params;
        
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: 'ID phim không hợp lệ' },
                { status: 400 }
            );
        }
        
        const body = await request.json();
        
        const movie = await Movie.findById(id);
        
        if (!movie) {
            return NextResponse.json(
                { error: 'Không tìm thấy phim' },
                { status: 404 }
            );
        }
        
        // Cập nhật các trường có trong body
        const updateFields = [
            'title', 'subtitle', 'image', 'video', 'episode', 'quality',
            'rating', 'year', 'duration', 'genre', 'category', 'director',
            'description', 'cast', 'tags', 'status', 'revenue'
        ];
        
        updateFields.forEach(field => {
            if (body[field] !== undefined) {
                movie[field] = body[field];
            }
        });
        
        await movie.save();
        
        return NextResponse.json({
            message: 'Cập nhật phim thành công',
            movie
        });
        
    } catch (error) {
        console.error('Lỗi cập nhật phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi cập nhật phim' },
            { status: 500 }
        );
    }
}

// DELETE - Xóa phim
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await connectDB();
        
        const { id } = params;
        
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: 'ID phim không hợp lệ' },
                { status: 400 }
            );
        }
        
        const movie = await Movie.findById(id);
        
        if (!movie) {
            return NextResponse.json(
                { error: 'Không tìm thấy phim' },
                { status: 404 }
            );
        }
        
        // Soft delete - chỉ đổi status thành "Đã xóa"
        movie.status = 'Đã xóa';
        await movie.save();
        
        return NextResponse.json({
            message: 'Xóa phim thành công'
        });
        
    } catch (error) {
        console.error('Lỗi xóa phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi xóa phim' },
            { status: 500 }
        );
    }
}
