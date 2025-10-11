import { NextRequest, NextResponse } from 'next/server';

// GET /api/tasks/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  return NextResponse.json({ message: "Task detail", id }, { status: 200 });
}

// PUT /api/tasks/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const body = await request.json();
  return NextResponse.json({ message: "đã update thành công", id, data: body }, { status: 200 });
}

// DELETE /api/tasks/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  return NextResponse.json({ message: "đã xoá thành công", id }, { status: 200 });
}

