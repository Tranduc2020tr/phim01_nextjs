import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/config/db.js';
import User from '../../../../lib/models/user.js';

export async function POST(request: NextRequest) {
    try {
        const { email, password, user: name } = await request.json();

        if (!email || !password || !name) {
            return NextResponse.json(
                { message: 'Email, password và tên người dùng là bắt buộc' },
                { status: 400 }
            );
        }

        await connectDB();

        const existingUser = await (User as any).findOne({ email });
        
        if (existingUser) {
            return NextResponse.json(
                { message: 'Email này đã được sử dụng' },
                { status: 409 }
            );
        }

        // Tạo user mới
        const newUser = new (User as any)({
            email,
            password,
            name
        });

        await newUser.save();

        return NextResponse.json({
            success: true,
            message: 'Đăng ký thành công',
            user: {
                id: newUser._id,
                email: newUser.email,
                name: newUser.name
            }
        }, { status: 201 });

    } catch (error) {
        console.error('Register error:', error);
        return NextResponse.json(
            { message: 'Lỗi server' },
            { status: 500 }
        );
    }
}
