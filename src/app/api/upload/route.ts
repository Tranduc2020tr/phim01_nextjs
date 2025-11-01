import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";
import { connectDB } from "../../../lib/config/db.js";
import Movie from "../../../lib/models/movie.js";
import { UploadSession } from "../../../lib/models/upload-session.model";

// Cấu hình cho route này để chấp nhận file lớn (5GB)
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '5gb',
    },
  },
};

// Cấu hình runtime cho Next.js 13+
export const runtime = 'nodejs';
export const maxDuration = 300; // 5 phút timeout

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Lấy các file từ form
    const imageFile = formData.get("image") as File;
    const trailerFile = formData.get("trailer") as File;
    const videoFile = formData.get("video") as File;

    // Lấy text data
    const textData = {
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string,
      year: formData.get("year") as string,
      duration: formData.get("duration") as string,
      genre: formData.get("genre") as string,
      category: formData.get("category") as string,
      director: formData.get("director") as string,
      description: formData.get("description") as string,
      quality: formData.get("quality") as string,
      episode: formData.get("episode") as string,
      rating: formData.get("rating") as string,
    };

    const uploadResults = {
      image: null as string | null,
      trailer: null as string | null,
      video: null as string | null,
      textData: textData,
      dailymotionData: null as any,
      dailymotionError: null as string | null,
    };

    // Tạo thư mục nếu chưa có
    const uploadsDir = join(process.cwd(), "public", "uploads", "movies");
    const imagesDir = join(uploadsDir, "images");
    const videosDir = join(uploadsDir, "videos");

    await mkdir(imagesDir, { recursive: true });
    await mkdir(videosDir, { recursive: true });

    // Upload image
    if (imageFile) {
      const imageExtension = imageFile.name.split(".").pop();
      const imageName = `${uuidv4()}.${imageExtension}`;
      const imagePath = join(imagesDir, imageName);

      const imageBytes = await imageFile.arrayBuffer();
      await writeFile(imagePath, Buffer.from(imageBytes));

      uploadResults.image = `/uploads/movies/images/${imageName}`;
    }

    // Upload trailer
    if (trailerFile) {
      const trailerExtension = trailerFile.name.split(".").pop();
      const trailerName = `${uuidv4()}.${trailerExtension}`;
      const trailerPath = join(videosDir, trailerName);

      const trailerBytes = await trailerFile.arrayBuffer();
      await writeFile(trailerPath, Buffer.from(trailerBytes));

      uploadResults.trailer = `/uploads/movies/videos/${trailerName}`;
    }

    // Upload video chính lên Dailymotion
    if (videoFile) {
      try {
        console.log("🔄 Đang upload video chính lên Dailymotion...");

        // Gọi API Dailymotion upload với publish và update
        const dailymotionFormData = new FormData();
        dailymotionFormData.append("video", videoFile);
        dailymotionFormData.append("title", textData.title);
        dailymotionFormData.append("description", textData.description || "");
        dailymotionFormData.append("private", "false"); // Mặc định public (như trong test)
        dailymotionFormData.append(
          "channel",
          process.env.DAILYMOTION_CHANNEL || "news"
        );
        dailymotionFormData.append("is_created_for_kids", "false"); // Mặc định không phải cho trẻ em

        const dailymotionResponse = await fetch(
          `${request.nextUrl.origin}/api/dailymotion/upload`,
          {
            method: "POST",
            body: dailymotionFormData,
          }
        );

        if (dailymotionResponse.ok) {
          const dailymotionResult = (await dailymotionResponse.json()) as any;
          console.log("✅ Upload và publish video lên Dailymotion thành công!");

          // Tạo iframe từ video ID với responsive wrapper
          const videoId = dailymotionResult.data.video_id;
          const iframeCode = videoId
            ? `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;"><iframe src="https://geo.dailymotion.com/player.html?video=${videoId}" style="width:100%; height:100%; position:absolute; left:0px; top:0px; overflow:hidden; border:none;" allowfullscreen title="Dailymotion Video Player" allow="web-share"></iframe></div>`
            : null;

          uploadResults.video =
            dailymotionResult.data.video_url || "dailymotion_uploaded";
          uploadResults.dailymotionData = {
            ...dailymotionResult.data,
            iframe: iframeCode,
          };
        } else {
          throw new Error(
            `Dailymotion upload failed: ${dailymotionResponse.status}`
          );
        }
      } catch (error) {
        console.error("❌ Lỗi upload video lên Dailymotion:", error);
        // Fallback: lưu video local
        const videoExtension = videoFile.name.split(".").pop();
        const videoName = `${uuidv4()}.${videoExtension}`;
        const videoPath = join(videosDir, videoName);

        const videoBytes = await videoFile.arrayBuffer();
        await writeFile(videoPath, Buffer.from(videoBytes));

        uploadResults.video = `/uploads/movies/videos/${videoName}`;
        uploadResults.dailymotionError =
          error instanceof Error ? error.message : "Unknown error";
      }
    }

    // Lưu thông tin phim vào database
    await connectDB();

    const movie = new Movie({
      title: textData.title,
      subtitle: textData.subtitle,
      image: uploadResults.image || "/assets/img/anh-phim.webp",
      video: uploadResults.video || "/assets/video/Download.mp4", // Video chính tạm thời
      videotrailer: uploadResults.trailer || "/assets/video/sample.mp4",
      episode: textData.episode || "Full",
      quality: textData.quality || "HD",
      rating: textData.rating || "0.0",
      year: textData.year,
      duration: textData.duration,
      genre: textData.genre,
      category: textData.category || "USA",
      director: textData.director,
      description: textData.description,
      status: "Hoạt động",
      // Lưu thông tin DailyMotion nếu có
      dailymotion_video_id: uploadResults.dailymotionData?.video_id || null,
      dailymotion_video_url: uploadResults.dailymotionData?.video_url || null,
      dailymotion_iframe: uploadResults.dailymotionData?.iframe || null,
    });

    await movie.save();

    return NextResponse.json({
      success: true,
      message: "Files uploaded and movie saved successfully",
      data: {
        ...uploadResults,
        movieId: movie._id,
      },
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to upload files",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
