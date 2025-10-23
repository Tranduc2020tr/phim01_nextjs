import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "../../../../lib/config/db.js";

/**
 * API để lấy tất cả DailyMotion Tokens từ database
 * GET /api/dailymotion/tokens - Lấy tất cả tokens đã lưu
 */

// Schema cho Dailymotion Token
const DailymotionTokenSchema = new mongoose.Schema({
  access_token: { type: String, required: true },
  refresh_token: { type: String, required: true },
  expires_at: { type: Date, required: true },
  uid: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

const DailymotionToken =
  mongoose.models.DailymotionToken ||
  mongoose.model("DailymotionToken", DailymotionTokenSchema);

export async function GET(request: NextRequest) {
  try {
    // Đảm bảo kết nối database
    await connectDB();

    // Lấy tất cả tokens
    const tokens = await DailymotionToken.find()
      .sort({ updated_at: -1 }) // Sắp xếp theo thời gian cập nhật mới nhất
      .limit(10); // Giới hạn 10 records gần nhất

    return NextResponse.json({
      success: true,
      message: `Found ${tokens.length} DailyMotion tokens`,
      data: {
        tokens: tokens.map((token) => ({
          id: token._id,
          uid: token.uid,
          access_token_preview: token.access_token.substring(0, 20) + "...",
          refresh_token_preview: token.refresh_token.substring(0, 20) + "...",
          expires_at: token.expires_at,
          created_at: token.created_at,
          updated_at: token.updated_at,
          is_expired: new Date() > new Date(token.expires_at),
        })),
        total: tokens.length,
      },
    });
  } catch (error: any) {
    console.error("Error fetching DailyMotion tokens:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
