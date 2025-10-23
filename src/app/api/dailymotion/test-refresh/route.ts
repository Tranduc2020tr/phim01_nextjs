import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";

/**
 * Test API để kiểm tra auto-refresh service
 * GET /api/dailymotion/test-refresh - Test auto-refresh functionality
 */

export async function GET(request: NextRequest) {
  try {
    console.log("🧪 Testing auto-refresh service...");

    // Lấy token hiện tại
    const token = await dailymotionService.getValidToken();

    return NextResponse.json({
      success: true,
      message: "Auto-refresh test completed",
      data: {
        token_preview: token.substring(0, 20) + "...",
        timestamp: new Date().toISOString(),
        auto_refresh_status: "working",
      },
    });
  } catch (error: any) {
    console.error("❌ Auto-refresh test error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp: new Date().toISOString(),
        auto_refresh_status: "failed",
      },
      { status: 500 }
    );
  }
}
