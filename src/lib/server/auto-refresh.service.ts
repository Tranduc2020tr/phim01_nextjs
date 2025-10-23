/**
 * AUTO REFRESH SERVICE - Tự động refresh token sau 20 phút
 *
 * Đặt file này tại: /lib/auto-refresh.service.ts
 */

import { dailymotionService } from "./dailymotion.service";

class AutoRefreshService {
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning = false;

  start() {
    if (this.isRunning) {
      console.log("⚠️ Auto-refresh service already running");
      return;
    }

    console.log("🚀 Starting auto-refresh service...");
    console.log("⏰ Token will be checked and refreshed every 20 minutes");

    // Chạy ngay lần đầu sau 1 phút
    setTimeout(() => {
      this.refreshToken();
    }, 60 * 1000);

    // Sau đó chạy mỗi 20 phút
    this.intervalId = setInterval(
      () => {
        this.refreshToken();
      },
      20 * 60 * 1000
    );

    this.isRunning = true;
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.isRunning = false;
      console.log("🛑 Auto-refresh service stopped");
    }
  }

  private async refreshToken() {
    try {
      const timestamp = new Date().toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour12: false,
      });

      console.log(`\n🔄 [${timestamp}] Auto-refresh: Checking token...`);

      await dailymotionService.getValidToken();

      console.log(`✅ [${timestamp}] Token is valid!`);
    } catch (error: any) {
      const timestamp = new Date().toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour12: false,
      });

      console.error(`❌ [${timestamp}] Auto-refresh error:`, error.message);

      if (error.message.includes("Chưa có token")) {
        console.log("ℹ️  Waiting for initial authentication...");
      }
    }
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      intervalMinutes: 20,
    };
  }
}

export const autoRefreshService = new AutoRefreshService();

// TỰ ĐỘNG KHỞI ĐỘNG khi import
if (typeof window === "undefined") {
  // Kiểm tra xem đã khởi động chưa để tránh khởi động nhiều lần
  if (!globalThis.__autoRefreshStarted) {
    globalThis.__autoRefreshStarted = true;
    autoRefreshService.start();
  }
}
