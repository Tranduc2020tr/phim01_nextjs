/**
 * MIDDLEWARE - Khởi động Auto Refresh Service
 *
 * Đặt file này tại: /middleware.ts (root của project)
 *
 * Middleware này đảm bảo auto-refresh service được khởi động
 * khi ứng dụng Next.js start
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Import để khởi động auto-refresh service
import './lib/auto-refresh.service';

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
}