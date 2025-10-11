import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/config/db.js';
import User from '../../../../lib/models/user.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: 'Email và password là bắt buộc' },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await (User as any).findOne({ email });
        if (!user) {
            return NextResponse.json(
                { message: 'Thông tin đăng nhập không hợp lệ' },
                { status: 400 }
            );
        }

        const isPasswordValid = password === user.password;

        if (!isPasswordValid) {
            return NextResponse.json(
                { message: 'Thông tin đăng nhập không hợp lệ' },
                { status: 400 }
            );
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        return NextResponse.json({ 
            token, 
            user: { 
                id: user._id, 
                email: user.email, 
                name: user.name, 
                role: user.role 
            } 
        }, { status: 200 });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { message: 'Lỗi server' },
            { status: 500 }
        );
    }
}
