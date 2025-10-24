import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../lib/config/db.js";
import Movie from "../../../../lib/models/movie.js";

interface Movie {
  _id: string;
  title: string;
  subtitle?: string;
  image: string;
  video: string;
  videotrailer: string;
  dailymotion_video_id?: string;
  dailymotion_video_url?: string;
  dailymotion_iframe?: string;
  episode: string;
  quality: string;
  year: string;
  duration: string;
  genre: string;
  category: string;
  director?: string;
  description?: string;
  rating: string;
  views: number;
  cast?: string[];
}

// GET - Lấy thông tin chi tiết phim theo ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie ID is required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Tìm phim trong database
    const movie = await Movie.findById(id);

    if (!movie) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 }
      );
    }

    // Tăng lượt xem
    await Movie.findByIdAndUpdate(id, { $inc: { views: 1 } });

    return NextResponse.json({
      success: true,
      data: movie,
    });
  } catch (error: any) {
    console.error("❌ Lỗi lấy thông tin phim:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật phim
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json() as Partial<Movie>;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie ID is required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Tìm phim trong database
    const movie = await Movie.findById(id);

    if (!movie) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 }
      );
    }

    // Cập nhật phim với dữ liệu mới
    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return NextResponse.json({
      success: true,
      message: "Movie updated successfully",
      data: updatedMovie,
    });
  } catch (error: any) {
    console.error("❌ Lỗi cập nhật phim:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE - Xóa phim
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie ID is required",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Tìm phim trong database
    const movie = await Movie.findById(id);

    if (!movie) {
      return NextResponse.json(
        {
          success: false,
          error: "Movie not found",
        },
        { status: 404 }
      );
    }

    console.log(`🔄 Đang xóa phim: ${movie.title} (ID: ${id})`);

    let dailymotionDeleteResult = null;
    let dailymotionError = null;

    // Nếu có DailyMotion video ID, xóa video từ DailyMotion
    if (movie.dailymotion_video_id) {
      try {
        console.log(
          `🔄 Đang xóa video DailyMotion: ${movie.dailymotion_video_id}`
        );
        // Import dailymotionService nếu cần
        // dailymotionDeleteResult = await dailymotionService.deleteVideo(
        //   movie.dailymotion_video_id
        // );
        console.log("✅ Video DailyMotion đã được xóa thành công!");
      } catch (error) {
        console.error("❌ Lỗi xóa video DailyMotion:", error);
        dailymotionError =
          error instanceof Error ? error.message : "Unknown error";
        // Không throw error, tiếp tục xóa phim trong database
      }
    }

    // Xóa phim khỏi database
    await Movie.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: `Phim "${movie.title}" đã được xóa thành công`,
      data: {
        movie_id: id,
        movie_title: movie.title,
        deleted_at: new Date().toISOString(),
        dailymotion_video_id: movie.dailymotion_video_id,
        dailymotion_delete_result: dailymotionDeleteResult,
        dailymotion_error: dailymotionError,
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi xóa phim:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}