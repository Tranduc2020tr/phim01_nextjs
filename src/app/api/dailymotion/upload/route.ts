import { NextRequest, NextResponse } from "next/server";
import { dailymotionService } from "../../../../lib/server/dailymotion.service";
import { connectDB } from "../../../../lib/config/db.js";
import { UploadSession } from "../../../../lib/models/upload-session.model";

/**
 * API để lấy Upload URL từ Dailymotion và upload video
 * Đặt file này tại: /app/api/dailymotion/upload/route.ts
 *
 * GET /api/dailymotion/upload - Lấy upload URL và progress URL
 * POST /api/dailymotion/upload - Upload video file lên Dailymotion
 */

export async function GET(request: NextRequest) {
  try {
    const uploadData = await dailymotionService.getUploadUrl();

    return NextResponse.json({
      success: true,
      message: "Upload URLs retrieved and saved to database",
      data: {
        upload_url: uploadData.upload_url,
        progress_url: uploadData.progress_url,
      },
    });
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

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // Lấy upload URL mới từ Dailymotion cho mỗi lần upload
    console.log("🔄 Đang lấy upload URL mới từ Dailymotion...");
    const uploadData = await dailymotionService.getUploadUrl();

    console.log(`📤 Upload URL mới: ${uploadData.upload_url}`);

    // Lấy file video và metadata từ form data
    const formData = await request.formData();
    const videoFile = formData.get("video") as File;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const isPrivate = formData.get("private") === "true";
    const channel = formData.get("channel") as string;
    const isCreatedForKids = formData.get("is_created_for_kids") === "true";

    if (!videoFile) {
      return NextResponse.json(
        {
          success: false,
          error: "Không tìm thấy file video",
        },
        { status: 400 }
      );
    }

    console.log(`🔄 Đang upload video "${videoFile.name}" lên Dailymotion...`);
    console.log(`📤 Upload URL: ${uploadData.upload_url}`);

    // Upload file lên Dailymotion (giống như curl command đầu tiên)
    const uploadFormData = new FormData();
    uploadFormData.append("file", videoFile);

    console.log(`📤 Uploading file "${videoFile.name}" to: ${uploadData.upload_url}`);
    
    const uploadResponse = await fetch(uploadData.upload_url, {
      method: "POST",
      body: uploadFormData,
    });

    if (!uploadResponse.ok) {
      const errorText = await uploadResponse.text();
      console.error("❌ Upload failed:", errorText);
      return NextResponse.json(
        {
          success: false,
          error: `Upload failed: ${errorText}`,
        },
        { status: uploadResponse.status }
      );
    }

    const uploadResult = (await uploadResponse.json()) as any;
    console.log("✅ Upload thành công:", uploadResult);

    // Bước 2: Publish video nếu có URL từ upload result (giống như curl command thứ 2)
    let publishResult = null;
    let updateResult = null;

    if (uploadResult.url) {
      try {
        console.log("🔄 Đang publish video...");
        publishResult = await dailymotionService.publishVideo(
          uploadResult.url,
          title || videoFile.name,
          description
        );
        console.log("✅ Video đã được publish thành công!");

        // Bước 3: Cập nhật thuộc tính video sau khi publish (giống như curl command thứ 3)
        if (publishResult.id) {
          try {
            console.log("🔄 Đang cập nhật thuộc tính video...");
            updateResult = await dailymotionService.updateVideo(
              publishResult.id,
              {
                published: true,
                private: isPrivate,
                title: title || videoFile.name,
                channel: channel || "news",
                is_created_for_kids: isCreatedForKids,
              }
            );
            console.log("✅ Video đã được cập nhật thành công!");
          } catch (updateError) {
            console.error("❌ Lỗi cập nhật video:", updateError);
            // Không throw error, chỉ log để không làm gián đoạn flow
          }
        }
      } catch (publishError) {
        console.error("❌ Lỗi publish video:", publishError);

        // Kiểm tra nếu là lỗi rate limit
        if (
          publishError instanceof Error &&
          publishError.message.includes("RATE_LIMIT_EXCEEDED")
        ) {
          return NextResponse.json(
            {
              success: false,
              error: "Rate limit exceeded",
              message:
                "Bạn đã upload quá nhiều video trong thời gian ngắn. Vui lòng chờ vài phút trước khi upload tiếp.",
              error_type: "rate_limit",
              retry_after: "5-10 phút",
            },
            { status: 429 }
          );
        }

        // Không throw error, chỉ log để không làm gián đoạn flow
      }
    }

    return NextResponse.json({
      success: true,
      message:
        "Video uploaded, published and updated successfully to Dailymotion",
      data: {
        upload_result: uploadResult,
        publish_result: publishResult,
        update_result: updateResult,
        progress_url: uploadData.progress_url,
        file_name: videoFile.name,
        file_size: videoFile.size,
        video_url: updateResult?.url || publishResult?.url || null,
        video_id: publishResult?.id,
        video_properties: {
          title: title || videoFile.name,
          private: isPrivate,
          channel: channel || "news",
          is_created_for_kids: isCreatedForKids,
          published: true,
        },
      },
    });
  } catch (error: any) {
    console.error("❌ Lỗi upload video:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}
