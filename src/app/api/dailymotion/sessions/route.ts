import { NextRequest, NextResponse } from "next/server";
import { UploadSession } from "../../../../lib/models/upload-session.model";
import { connectDB } from "../../../../lib/config/db.js";

/**
 * API để lấy tất cả Upload Sessions từ database
 * GET /api/dailymotion/sessions - Lấy tất cả upload URLs đã lưu
 */

export async function GET(request: NextRequest) {
  try {
    // Đảm bảo kết nối database
    await connectDB();

    // Lấy tất cả upload sessions
    const sessions = await UploadSession.find()
      .sort({ created_at: -1 }) // Sắp xếp theo thời gian tạo mới nhất
      .limit(50); // Giới hạn 50 records gần nhất

    return NextResponse.json({
      success: true,
      message: `Found ${sessions.length} upload sessions`,
      data: {
        sessions: sessions.map((session) => ({
          id: session._id,
          upload_url: session.upload_url,
          progress_url: session.progress_url,
          created_at: session.created_at,
        })),
        total: sessions.length,
      },
    });
  } catch (error: any) {
    console.error("Error fetching upload sessions:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
