import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";

/**
 * OAuth Authorization Code Flow
 * Đặt file này tại: /app/api/dailymotion/auth/route.ts
 */

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const action = searchParams.get("action");

    // Lấy URL authorize
    if (action === "authorize") {
      const authorizeUrl = dailymotionService.getAuthorizeUrl();

      return NextResponse.json({
        success: true,
        data: {
          authorizeUrl,
        },
      });
    }

    // Nhận code và đổi lấy token
    if (code) {
      const tokenData = await dailymotionService.exchangeCodeForToken(code);

      return NextResponse.json({
        success: true,
        message: "Authentication successful",
        data: {
          uid: tokenData.uid,
          expires_in: tokenData.expires_in,
        },
      });
    }

    // Kiểm tra trạng thái
    if (action === "status") {
      try {
        const token = await dailymotionService.getValidToken();
        return NextResponse.json({
          success: true,
          message: "Token đang hoạt động",
          data: {
            has_token: true,
            token_preview: token.substring(0, 20) + "...",
          },
        });
      } catch (error: any) {
        return NextResponse.json({
          success: false,
          message: error.message,
        });
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Missing parameters",
      },
      { status: 400 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
