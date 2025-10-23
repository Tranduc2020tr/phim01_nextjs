import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../../lib/server/dailymotion.service";

/**
 * API để xóa video từ Dailymotion
 * DELETE /api/dailymotion/delete/[videoId]
 *
 * Sử dụng:
 * curl -X DELETE \
 *   -H 'Authorization: Bearer <ACCESS_TOKEN>' \
 *   "https://api.dailymotion.com/video/<VIDEO_ID>"
 */

export async function DELETE(
  request: NextRequest,
  { params }: { params: { videoId: string } }
) {
  try {
    const { videoId } = params;

    if (!videoId) {
      return NextResponse.json(
        {
          success: false,
          error: "Video ID is required",
        },
        { status: 400 }
      );
    }

    console.log(`🔄 Đang xóa video ID: ${videoId} từ Dailymotion...`);

    // Gọi service để xóa video
    const deleteResult = await dailymotionService.deleteVideo(videoId);

    return NextResponse.json({
      success: true,
      message: `Video ${videoId} đã được xóa thành công từ Dailymotion`,
      data: {
        video_id: videoId,
        delete_result: deleteResult,
        deleted_at: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi xóa video:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
