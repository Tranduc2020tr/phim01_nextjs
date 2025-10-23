import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";

/**
 * API để lấy video URL thực từ Dailymotion video ID
 * GET /api/dailymotion/video-url/[videoId] - Lấy video URL từ video ID
 */

export async function GET(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const videoId = params.videoId;

    if (!videoId) {
      return NextResponse.json(
        {
          success: false,
          error: "Video ID is required",
        },
        { status: 400 }
      );
    }

    console.log(`🔄 Đang lấy video URL cho video ID: ${videoId}`);

    // Lấy access token
    const token = await dailymotionService.getValidToken();

    // Gọi API Dailymotion để lấy thông tin video
    const response = await fetch(
      `https://api.dailymotion.com/video/${videoId}?fields=id,title,url,embed_url`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to get video info: ${error}`);
    }

    const videoData = await response.json();
    console.log("✅ Video data:", videoData);

    return NextResponse.json({
      success: true,
      message: "Video URL retrieved successfully",
      data: {
        video_id: videoData.id,
        title: videoData.title,
        url: videoData.url,
        embed_url: videoData.embed_url,
        // Trả về embed URL để có thể sử dụng trong video player
        video_url: videoData.embed_url || videoData.url,
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi lấy video URL:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
