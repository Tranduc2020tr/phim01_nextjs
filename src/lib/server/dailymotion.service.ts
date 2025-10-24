import mongoose from "mongoose";
import { UploadSession } from "../models/upload-session.model";
import { connectDB } from "../config/db.js";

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

interface TokenData {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  uid?: string;
}

class DailymotionService {
  private clientId: string;
  private clientSecret: string;
  private redirectUri: string;
  private channel: string;
  private baseUrl = "https://api.dailymotion.com";

  constructor() {
    this.clientId = process.env.DAILYMOTION_CLIENT_ID || "";
    this.clientSecret = process.env.DAILYMOTION_CLIENT_SECRET || "";
    this.redirectUri = process.env.DAILYMOTION_REDIRECT_URI || "";
    this.channel = process.env.DAILYMOTION_CHANNEL || "news";
  }

  /**
   * Đảm bảo database được kết nối
   */
  private async ensureDBConnection() {
    if (mongoose.connections[0].readyState !== 1) {
      await connectDB();
    }
  }

  /**
   * Bước 1: Tạo URL authorize để user đăng nhập
   */
  getAuthorizeUrl(): string {
    const params = new URLSearchParams({
      response_type: "code",
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      scope: "manage_videos manage_players",
    });
    return `${this.baseUrl}/oauth/authorize?${params.toString()}`;
  }

  /**
   * Bước 3: Đổi authorization code → access_token
   */
  async exchangeCodeForToken(code: string): Promise<TokenData> {
    console.log("🔄 Đang đổi authorization code → access_token...");

    const response = await fetch(`${this.baseUrl}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: this.clientId,
        client_secret: this.clientSecret,
        redirect_uri: this.redirectUri,
        code: code,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to exchange code for token: ${error}`);
    }

    const data = (await response.json()) as TokenData;
    console.log("✅ Lấy access_token thành công!");

    // Lấy thông tin user để có uid
    const userInfo = await this.getUserInfo(data.access_token);
    console.log(`✅ UID: ${userInfo.id}`);

    // Lưu token vào database
    await this.saveToken({
      ...data,
      uid: userInfo.id,
    });

    return { ...data, uid: userInfo.id };
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(refreshToken: string): Promise<TokenData> {
    console.log("🔄 Đang refresh access token...");

    const response = await fetch(`${this.baseUrl}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: this.clientId,
        client_secret: this.clientSecret,
        refresh_token: refreshToken,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to refresh token: ${error}`);
    }

    const data = (await response.json()) as TokenData;

    // Đảm bảo database được kết nối
    await this.ensureDBConnection();

    // Lấy uid từ token cũ
    const oldToken = await DailymotionToken.findOne({
      refresh_token: refreshToken,
    });
    const uid = oldToken?.uid || "";

    // Cập nhật token mới
    await this.saveToken({
      ...data,
      uid,
    });

    console.log("✅ Refresh token thành công!");
    return { ...data, uid };
  }

  /**
   * Lưu hoặc cập nhật token vào database
   */
  async saveToken(tokenData: TokenData): Promise<void> {
    await this.ensureDBConnection();
    const expiresAt = new Date(Date.now() + tokenData.expires_in * 1000);

    await DailymotionToken.findOneAndUpdate(
      { uid: tokenData.uid },
      {
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token,
        expires_at: expiresAt,
        uid: tokenData.uid,
        updated_at: new Date(),
      },
      { upsert: true, new: true }
    );

    console.log("💾 Token đã được lưu vào MongoDB");
  }

  /**
   * Lấy token từ database và tự động refresh nếu gần hết hạn (20 phút)
   */
  async getValidToken(): Promise<string> {
    await this.ensureDBConnection();
    const tokenDoc = await DailymotionToken.findOne().sort({ updated_at: -1 });

    if (!tokenDoc) {
      throw new Error(
        "❌ Chưa có token trong database. Vui lòng xác thực lần đầu bằng cách gọi /api/dailymotion/auth?action=authorize"
      );
    }

    const now = new Date();
    const expiresAt = new Date(tokenDoc.expires_at);
    const timeUntilExpiry = expiresAt.getTime() - now.getTime();
    const twentyMinutes = 20 * 60 * 1000;

    // Nếu token còn ít hơn 20 phút thì refresh
    if (timeUntilExpiry < twentyMinutes) {
      console.log("⏰ Token sắp hết hạn (< 20 phút), đang tự động refresh...");
      const newToken = await this.refreshAccessToken(tokenDoc.refresh_token);
      return newToken.access_token;
    }

    console.log(
      `✅ Token còn hợp lệ (còn ${Math.floor(timeUntilExpiry / 60000)} phút)`
    );
    return tokenDoc.access_token;
  }

  /**
   * Lấy thông tin user từ access token
   */
  async getUserInfo(accessToken: string): Promise<any> {
    const response = await fetch(
      `${this.baseUrl}/user/me?fields=id,username,email`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to get user info");
    }

    return await response.json();
  }

  /**
   * Lấy Upload URL và Progress URL từ Dailymotion
   * Tự động lấy access_token từ database
   * Trả về: { upload_url, progress_url }
   */
  async getUploadUrl(): Promise<{ upload_url: string; progress_url: string }> {
    console.log("🔄 Đang lấy upload URL từ Dailymotion...");

    // Tự động lấy token từ database (và refresh nếu cần)
    const token = await this.getValidToken();

    const response = await fetch(`${this.baseUrl}/file/upload`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to get upload URL: ${error}`);
    }

    const data = (await response.json()) as {
      upload_url: string;
      progress_url: string;
    };
    console.log("✅ Upload URL đã được lấy thành công!");

    // Lưu vào database
    await this.saveUploadUrl(data.upload_url, data.progress_url);

    return {
      upload_url: data.upload_url,
      progress_url: data.progress_url,
    };
  }

  /**
   * Cập nhật Upload URL vào database - CHỈ 2 URL
   */
  private async saveUploadUrl(
    uploadUrl: string,
    progressUrl: string
  ): Promise<void> {
    await this.ensureDBConnection();

    // Xóa tất cả records cũ
    await UploadSession.deleteMany({});

    // Tạo record mới duy nhất
    await UploadSession.create({
      upload_url: uploadUrl,
      progress_url: progressUrl,
      created_at: new Date(),
    });

    console.log("💾 Upload URLs đã được cập nhật vào MongoDB");
  }

  /**
   * Publish video sau khi upload thành công
   * @param uploadUrl URL của video đã upload
   * @param title Tiêu đề video
   * @param description Mô tả video
   * @returns Thông tin video đã publish
   */
  async publishVideo(
    uploadUrl: string,
    title: string,
    description?: string
  ): Promise<any> {
    console.log("🔄 Đang publish video lên Dailymotion...");
    console.log(`📤 Upload URL: ${uploadUrl}`);

    // Lấy access token từ database
    const token = await this.getValidToken();

    // Sử dụng đúng endpoint như trong curl command của user
    const publishData = new URLSearchParams({
      url: uploadUrl,
    });
    
    console.log(`📤 Publishing video with URL: ${uploadUrl}`);

    const response = await fetch(
      `${this.baseUrl}/user/${this.channel}/videos`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        body: publishData,
      }
    );

    if (!response.ok) {
      const error = await response.text();
      let errorData;

      try {
        errorData = JSON.parse(error);
      } catch {
        errorData = { error: { message: error } };
      }

      // Kiểm tra nếu là lỗi rate limit
      if (
        response.status === 403 &&
        errorData.error?.error_data?.reason === "upload_limit_exceeded"
      ) {
        throw new Error(
          `RATE_LIMIT_EXCEEDED: ${errorData.error.message}. Vui lòng chờ vài phút trước khi upload tiếp.`
        );
      }

      // Nếu lỗi 403 và không phải channel mặc định, thử với /user/me/videos
      if (response.status === 403 && this.channel !== "me") {
        console.log(
          `⚠️ Không có quyền upload vào channel ${this.channel}, thử với /user/me/videos...`
        );

        const fallbackResponse = await fetch(`${this.baseUrl}/user/me/videos`, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
          body: publishData,
        });

        if (!fallbackResponse.ok) {
          const fallbackError = await fallbackResponse.text();
          let fallbackErrorData;

          try {
            fallbackErrorData = JSON.parse(fallbackError);
          } catch {
            fallbackErrorData = { error: { message: fallbackError } };
          }

          // Kiểm tra nếu fallback cũng bị rate limit
          if (
            fallbackResponse.status === 403 &&
            fallbackErrorData.error?.error_data?.reason ===
              "upload_limit_exceeded"
          ) {
            throw new Error(
              `RATE_LIMIT_EXCEEDED: ${fallbackErrorData.error.message}. Vui lòng chờ vài phút trước khi upload tiếp.`
            );
          }

          throw new Error(
            `Failed to publish video to both ${this.channel} and me: ${fallbackError}`
          );
        }

        const fallbackResult = (await fallbackResponse.json()) as any;
        console.log("✅ Video đã được publish thành công với /user/me/videos!");
        console.log(`🎬 Video ID: ${fallbackResult.id}`);
        console.log(`📝 Title: ${fallbackResult.title}`);
        console.log(`👤 Owner: ${fallbackResult.owner}`);

        return fallbackResult;
      }

      throw new Error(`Failed to publish video: ${error}`);
    }

    const result = (await response.json()) as any;
    console.log("✅ Video đã được publish thành công!");
    console.log(`🎬 Video ID: ${result.id}`);
    console.log(`📝 Title: ${result.title}`);
    console.log(`👤 Owner: ${result.owner}`);

    return result;
  }

  /**
   * Cập nhật thuộc tính video sau khi publish
   * @param videoId ID của video đã publish
   * @param options Các thuộc tính cần cập nhật
   * @returns Kết quả cập nhật
   */
  async updateVideo(
    videoId: string,
    options: {
      title?: string;
      private?: boolean;
      channel?: string;
      is_created_for_kids?: boolean;
      published?: boolean;
    }
  ): Promise<any> {
    console.log("🔄 Đang cập nhật thuộc tính video...");
    console.log(`🎬 Video ID: ${videoId}`);
    console.log(`⚙️ Options:`, options);

    // Lấy access token từ database
    const token = await this.getValidToken();

    const updateData = new URLSearchParams();

    // Sử dụng đúng thứ tự parameters như trong curl command của user
    if (options.published !== undefined)
      updateData.append("published", options.published.toString());
    if (options.private !== undefined)
      updateData.append("private", options.private.toString());
    if (options.title) updateData.append("title", options.title);
    if (options.channel) updateData.append("channel", options.channel);
    else updateData.append("channel", "news");
    if (options.is_created_for_kids !== undefined)
      updateData.append(
        "is_created_for_kids",
        options.is_created_for_kids.toString()
      );
      
    console.log(`📤 Updating video ${videoId} with data:`, updateData.toString());

    const response = await fetch(`${this.baseUrl}/video/${videoId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      body: updateData,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to update video: ${error}`);
    }

    const result = (await response.json()) as any;
    console.log("✅ Video đã được cập nhật thành công!");
    console.log(`📝 Updated video:`, result);

    return result;
  }

  /**
   * Xóa video từ Dailymotion
   * @param videoId ID của video cần xóa
   * @returns Kết quả xóa video
   */
  async deleteVideo(videoId: string): Promise<any> {
    console.log("🔄 Đang xóa video từ Dailymotion...");
    console.log(`🎬 Video ID: ${videoId}`);

    // Lấy access token từ database
    const token = await this.getValidToken();

    const response = await fetch(`${this.baseUrl}/video/${videoId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to delete video: ${error}`);
    }

    const result = (await response.json()) as any;
    console.log("✅ Video đã được xóa thành công!");
    console.log(`🗑️ Deleted video ID: ${videoId}`);

    return result;
  }
}

export const dailymotionService = new DailymotionService();

// Import auto-refresh service để tự động khởi động
import "./auto-refresh.service";
