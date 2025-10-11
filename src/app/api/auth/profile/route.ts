import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/config/db.js';
import User from '../../../../lib/models/user.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { message: 'Token không hợp lệ' },
                { status: 401 }
            );
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify JWT token
        const decoded = jwt.verify(token, JWT_SECRET) as any;
        
        if (!decoded.userId) {
            return NextResponse.json(
                { message: 'Token không hợp lệ' },
                { status: 401 }
            );
        }

        await connectDB();

        // Find user by ID from token
        const user = await (User as any).findById(decoded.userId);
        
        if (!user) {
            return NextResponse.json(
                { message: 'Không tìm thấy người dùng' },
                { status: 404 }
            );
        }

        // Return user information (excluding password)
        return NextResponse.json({
            id: user._id,
            email: user.email,
            name: user.name,
            role: user.role
        }, { status: 200 });

    } catch (error) {
        console.error('Profile error:', error);
        
        if (error instanceof jwt.JsonWebTokenError) {
            return NextResponse.json(
                { message: 'Token không hợp lệ hoặc đã hết hạn' },
                { status: 401 }
            );
        }
        
        return NextResponse.json(
            { message: 'Lỗi server' },
            { status: 500 }
        );
    }
}
