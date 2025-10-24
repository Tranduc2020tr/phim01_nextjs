import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../lib/config/db.js";
import Movie from "../../../lib/models/movie.js";

/**
 * API để cập nhật iframe cho tất cả các phim đã có dailymotion_video_id nhưng chưa có iframe
 * GET /api/fix-dailymotion-urls
 */

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Tìm tất cả phim có dailymotion_video_id nhưng chưa có iframe
    const movies = await Movie.find({
      dailymotion_video_id: { $exists: true, $ne: null },
      $or: [
        { dailymotion_iframe: { $exists: false } },
        { dailymotion_iframe: null },
        { dailymotion_iframe: "" },
      ],
    });

    console.log(`🔄 Tìm thấy ${movies.length} phim cần cập nhật iframe`);

    const results = [];

    for (const movie of movies) {
      try {
        // Tạo iframe từ video ID với responsive wrapper
        const iframeCode = `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;"><iframe src="https://geo.dailymotion.com/player.html?video=${movie.dailymotion_video_id}" style="width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden; border:none;" allowfullscreen title="Dailymotion Video Player" allow="web-share"></iframe></div>`;

        // Cập nhật phim với iframe
        await Movie.findByIdAndUpdate(movie._id, {
          dailymotion_iframe: iframeCode,
        });

        results.push({
          movie_id: movie._id,
          title: movie.title,
          dailymotion_video_id: movie.dailymotion_video_id,
          status: "success",
          iframe: iframeCode,
        });

        console.log(`✅ Đã cập nhật iframe cho phim: ${movie.title}`);
      } catch (error) {
        console.error(`❌ Lỗi cập nhật phim ${movie.title}:`, error);
        results.push({
          movie_id: movie._id,
          title: movie.title,
          dailymotion_video_id: movie.dailymotion_video_id,
          status: "error",
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: `Đã cập nhật iframe cho ${results.filter((r) => r.status === "success").length}/${movies.length} phim`,
      data: {
        total_movies: movies.length,
        updated_count: results.filter((r) => r.status === "success").length,
        error_count: results.filter((r) => r.status === "error").length,
        results: results,
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi cập nhật iframe:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
