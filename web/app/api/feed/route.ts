import { NextResponse } from "next/server";
import feedItems from "@/mocks/data/feed-items.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("pageSize")) || 20;
  const category = searchParams.get("category");

  const filtered = category
    ? feedItems.filter((item) => item.category.id === category)
    : feedItems;

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return NextResponse.json({
    data,
    pagination: { page, pageSize, totalItems, totalPages },
  });
}