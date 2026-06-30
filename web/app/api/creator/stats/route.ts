import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: {
      totalViews: 125800,
      totalViewsTrend: 12.3,
      totalFollowers: 3450,
      totalFollowersTrend: 8.7,
      totalRevenue: 567.89,
      totalRevenueTrend: -3.2,
      contentCount: 15,
      contentCountTrend: 5.1,
    },
    message: "success",
  });
}