import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../lib/config/db.js';
import Movie from '../../../lib/models/movie.js';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

// Helper function để lưu file
async function saveFile(file: File, directory: string): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Tạo tên file unique
    const fileExtension = path.extname(file.name);
    const fileName = `${uuidv4()}${fileExtension}`;
    
    // Tạo thư mục nếu chưa có
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', directory);
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    const filePath = path.join(uploadDir, fileName);
    fs.writeFileSync(filePath, buffer);
    
    return `/uploads/${directory}/${fileName}`;
}

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        
        const formData = await request.formData();
        
        // Lấy thông tin phim từ formData
        const title = formData.get('title') as string;
        const subtitle = formData.get('subtitle') as string;
        const year = formData.get('year') as string;
        const duration = formData.get('duration') as string;
        const genre = formData.get('genre') as string;
        const category = formData.get('category') as string;
        const director = formData.get('director') as string;
        const description = formData.get('description') as string;
        const quality = formData.get('quality') as string;
        const episode = formData.get('episode') as string;
        const rating = formData.get('rating') as string;
        
        // Lấy files
        const imageFile = formData.get('image') as File;
        const videoFile = formData.get('video') as File;
        
        if (!title || !year || !duration || !genre || !imageFile || !videoFile) {
            return NextResponse.json(
                { error: 'Thiếu thông tin bắt buộc' },
                { status: 400 }
            );
        }
        
        // Lưu files
        const imagePath = await saveFile(imageFile, 'movies/images');
        const videoPath = await saveFile(videoFile, 'movies/videos');
        
        // Tạo phim mới
        const movie = new Movie({
            title,
            subtitle,
            year,
            duration,
            genre,
            category: category || 'USA',
            director,
            description,
            quality: quality || 'HD',
            episode: episode || 'Full',
            rating: rating || '0.0',
            image: imagePath,
            video: videoPath,
            link: `movie-${uuidv4()}`,
            status: 'Hoạt động'
        });
        
        await movie.save();
        
        return NextResponse.json(
            { 
                message: 'Upload phim thành công',
                movie: movie 
            },
            { status: 201 }
        );
        
    } catch (error) {
        console.error('Lỗi upload phim:', error);
        return NextResponse.json(
            { error: 'Lỗi server khi upload phim' },
            { status: 500 }
        );
    }
}
