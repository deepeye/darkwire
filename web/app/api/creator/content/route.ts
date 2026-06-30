import { NextResponse } from "next/server";

const contentItems = [
  { id: "c-1", title: "百慕大三角：2025年最新卫星数据揭示异常磁场", type: "article", status: "published", publishedAt: "2026-05-18T08:00:00Z", viewCount: 45230 },
  { id: "c-2", title: "日本灵异录像：深夜地铁站的神秘身影", type: "video", status: "published", publishedAt: "2026-05-17T22:00:00Z", viewCount: 89100 },
  { id: "c-3", title: "南极冰层下发现的未知生物化石群【图集】", type: "image-set", status: "reviewing", publishedAt: null, viewCount: 0 },
  { id: "c-4", title: "罗塞塔石碑隐藏的第二层密码已被破解", type: "article", status: "draft", publishedAt: null, viewCount: 0 },
  { id: "c-5", title: "UFO目击报告：军方首次公开承认", type: "video", status: "published", publishedAt: "2026-05-14T18:00:00Z", viewCount: 123400 },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page")) || 1;

  return NextResponse.json({
    data: { items: contentItems, total: contentItems.length },
    message: "success",
  });
}