import { NextResponse } from "next/server";
import {connectDB} from "../../../lib/config/db";
import User from "../../../lib/models/user";

export async function GET() {
    try {
        console.log('Bắt đầu kết nối database...');
        await connectDB();
        console.log('Kết nối database thành công');

        console.log('Bắt đầu tìm kiếm users...');
        const user = await (User as any).find({}).select("-password");
        
        // Map username to name for backward compatibility
        const usersWithName = user.map((u: any) => {
            const userObj = u.toObject();
            return {
                ...userObj,
                name: userObj.username || userObj.name || 'Unknown'
            };
        });
        console.log('Tìm thấy users:', user?.length || 0);
        
        return NextResponse.json({
            success: true,
            users: usersWithName,
        })
    } catch (error) {
        console.error('Lỗi chi tiết khi lấy danh sách:', error);
        return NextResponse.json({
            success: false,
            message: 'Lỗi lấy danh sách người dùng',
            error: error instanceof Error ? error.message : 'Unknown error'
            },
           { status:500});
    }
}
