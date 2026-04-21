import { NextRequest, NextResponse } from "next/server";
import { guestbookEntries } from "@/data/guestbook";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const index = guestbookEntries.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Không tìm thấy lời nhắn" }, { status: 404 });
  }
  const deleted = guestbookEntries.splice(index, 1)[0];
  return NextResponse.json(deleted);
}

export async function GET() {
  // Thêm dòng này để ép server đợi 3 giây (3000ms) rồi mới trả dữ liệu
  await new Promise((resolve) => setTimeout(resolve, 3000));
  
  return NextResponse.json(guestbookEntries);
}