import { http, HttpResponse, delay } from "msw";
import revenueData from "../data/revenue-data.json";

export const revenueHandlers = [
  http.get("/api/creator/revenue", async () => {
    await delay(200);
    return HttpResponse.json({ data: revenueData.summary, message: "success" });
  }),

  http.get("/api/creator/withdrawals", async () => {
    await delay(200);
    return HttpResponse.json({
      data: { transactions: revenueData.transactions, withdrawals: revenueData.withdrawals },
      message: "success",
    });
  }),
];