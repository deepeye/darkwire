import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";
import type { RevenueSummary, Transaction, Withdrawal } from "@/types/revenue";

export function fetchRevenueSummary() {
  return apiClient.get("creator/revenue").json<ApiResponse<RevenueSummary>>();
}

export function fetchTransactions(page: number = 1) {
  return apiClient
    .get("creator/withdrawals", { searchParams: { page } })
    .json<ApiResponse<{ transactions: Transaction[]; withdrawals: Withdrawal[] }>>();
}

export const revenueKeys = {
  all: ["revenue"] as const,
  summary: ["revenue", "summary"] as const,
  transactions: (page: number) => ["revenue", "transactions", { page }] as const,
};