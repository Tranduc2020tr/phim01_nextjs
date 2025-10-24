import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";

/**
 * API để kiểm tra quyền truy cập channel và thông tin user
 * GET /api/dailymotion/check-access
 */

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const channel =
      searchParams.get("channel") ||
      process.env.DAILYMOTION_CHANNEL ||
      "news";

    console.log(`🔍 Đang kiểm tra quyền truy cập channel: ${channel}`);

    // Lấy access token
    const token = await dailymotionService.getValidToken();

    // Kiểm tra thông tin user hiện tại
    const userResponse = await fetch("https://api.dailymotion.com/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!userResponse.ok) {
      throw new Error("Không thể lấy thông tin user");
    }

    const userInfo = await userResponse.json() as any;
    console.log("👤 User info:", userInfo);

    // Kiểm tra quyền truy cập channel
    let channelAccess: {
      hasAccess: boolean;
      error: string | null;
      channelInfo: any | null;
    } = {
      hasAccess: false,
      error: null,
      channelInfo: null,
    };

    try {
      const channelResponse = await fetch(
        `https://api.dailymotion.com/user/${channel}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (channelResponse.ok) {
        const channelInfo = await channelResponse.json();
        channelAccess = {
          hasAccess: true,
          error: null,
          channelInfo: channelInfo,
        };
        console.log(`✅ Có quyền truy cập channel: ${channel}`);
      } else {
        const error = await channelResponse.text();
        channelAccess = {
          hasAccess: false,
          error: error,
          channelInfo: null,
        };
        console.log(`❌ Không có quyền truy cập channel: ${channel}`);
      }
    } catch (error) {
      channelAccess = {
        hasAccess: false,
        error: error instanceof Error ? error.message : "Unknown error",
        channelInfo: null,
      };
    }

    return NextResponse.json({
      success: true,
      message: "Channel access check completed",
      data: {
        currentUser: {
          id: userInfo?.id || 'unknown',
          username: userInfo?.username || 'unknown',
          screenname: userInfo?.screenname || 'unknown',
        },
        targetChannel: channel,
        channelAccess: channelAccess,
        recommendations: {
          useMeEndpoint: !channelAccess.hasAccess,
          message: channelAccess.hasAccess
            ? `Có thể upload vào channel ${channel}`
            : `Không có quyền upload vào channel ${channel}. Nên sử dụng /user/me/videos`,
        },
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi kiểm tra quyền truy cập:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
