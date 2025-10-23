import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";
import { UploadSession } from "../../../../lib/models/upload-session.model";
import mongoose from "mongoose";
import { connectDB } from "../../../../lib/config/db.js";

/**
 * API tổng hợp để lấy TẤT CẢ thông tin cần thiết cho upload
 * GET /api/dailymotion/all - Lấy tất cả keys, tokens, URLs trong 1 lần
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

    // Lấy tất cả thông tin song song
    const [tokens, sessions, currentToken] = await Promise.all([
      // Tất cả tokens
      DailymotionToken.find().sort({ updated_at: -1 }).limit(10),
      // Tất cả upload sessions
      UploadSession.find().sort({ created_at: -1 }).limit(50),
      // Token hiện tại đang hoạt động
      dailymotionService.getValidToken().catch(() => null),
    ]);

    // Lấy upload URL mới nếu cần
    let newUploadData = null;
    try {
      newUploadData = await dailymotionService.getUploadUrl();
    } catch (error) {
      console.log("Could not get new upload URL:", error.message);
    }

    return NextResponse.json({
      success: true,
      message: "All DailyMotion data retrieved successfully",
      data: {
        // Token hiện tại
        current_token: currentToken
          ? {
              preview: currentToken.substring(0, 20) + "...",
              length: currentToken.length,
              status: "active",
            }
          : null,

        // Tất cả tokens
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

        // Tất cả upload sessions
        upload_sessions: sessions.map((session) => ({
          id: session._id,
          upload_url: session.upload_url,
          progress_url: session.progress_url,
          created_at: session.created_at,
        })),

        // Upload URL mới (nếu có)
        new_upload: newUploadData
          ? {
              upload_url: newUploadData.upload_url,
              progress_url: newUploadData.progress_url,
              generated_at: new Date().toISOString(),
            }
          : null,

        // Thống kê
        stats: {
          total_tokens: tokens.length,
          total_sessions: sessions.length,
          active_tokens: tokens.filter(
            (t) => new Date() <= new Date(t.expires_at)
          ).length,
          expired_tokens: tokens.filter(
            (t) => new Date() > new Date(t.expires_at)
          ).length,
          latest_session: sessions[0]?.created_at || null,
          latest_token_update: tokens[0]?.updated_at || null,
        },
      },
    });
  } catch (error: any) {
    console.error("Error fetching all DailyMotion data:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
