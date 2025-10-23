import { NextRequest, NextResponse } from "next/server";

// GET /api/tasks
export async function GET(request: NextRequest) {
  return NextResponse.json(
    { message: "Hello from tasks API" },
    { status: 200 },
  );
}

// POST /api/tasks
export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json(
    { message: "đã thêm vào thành công", data: body },
    { status: 201 },
  );
}
