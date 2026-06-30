import { NextResponse } from "next/server";
import categories from "@/mocks/data/categories.json";

export async function GET() {
  return NextResponse.json({ data: categories, message: "success" });
}