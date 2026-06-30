import { NextResponse } from "next/server";
import feedItems from "@/mocks/data/feed-items.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const page = Number(searchParams.get("page")) || 1;
  const pageSize = 20;

  const filtered = q
    ? feedItems.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.name.toLowerCase().includes(q)
      )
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