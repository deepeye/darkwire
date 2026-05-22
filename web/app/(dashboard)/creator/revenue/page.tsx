"use client";

import { useQuery } from "@tanstack/react-query";
import { revenueKeys } from "@/lib/api/query-keys";
import { fetchRevenueSummary, fetchTransactions } from "@/lib/api/revenue";
import { StatCard } from "@/components/creator/stat-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const transactionTypeLabels: Record<string, string> = {
  earnings: "收益",
  withdrawal: "提现",
};

const transactionStatusColors: Record<string, string> = {
  completed: "bg-green-500/20 text-green-500 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-500 border-red-500/30",
};

const transactionStatusLabels: Record<string, string> = {
  completed: "已完成",
  pending: "待处理",
  failed: "失败",
};

const CreatorRevenuePage = () => {
  const summaryQuery = useQuery({
    queryKey: revenueKeys.summary,
    queryFn: () => fetchRevenueSummary().then((res) => res.data),
  });

  const transactionsQuery = useQuery({
    queryKey: revenueKeys.transactions(1),
    queryFn: () => fetchTransactions(1).then((res) => res.data),
  });

  if (summaryQuery.isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="font-heading text-2xl font-bold">收益中心</h1>
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const summary = summaryQuery.data;

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-2xl font-bold">收益中心</h1>
      {summary && (
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="总收益" value={`¥${summary.totalEarnings.toFixed(2)}`} trend={15.2} />
          <StatCard label="可用余额" value={`¥${summary.availableBalance.toFixed(2)}`} />
          <StatCard label="待结算" value={`¥${summary.pendingIncome.toFixed(2)}`} />
        </div>
      )}
      <div className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">交易记录</h2>
        {transactionsQuery.isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-lg" />)
        ) : transactionsQuery.data ? (
          <div className="space-y-3">
            {transactionsQuery.data.transactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-lg bg-card">
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm truncate">{tx.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={`font-label text-xs ${transactionStatusColors[tx.status]}`}>
                      {transactionStatusLabels[tx.status]}
                    </Badge>
                    <Badge className="font-label text-xs bg-secondary/20 text-secondary border-secondary/30">
                      {transactionTypeLabels[tx.type]}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-heading font-bold ${tx.type === "withdrawal" ? "text-red-500" : "text-green-500"}`}>
                    {tx.type === "withdrawal" ? "-" : "+"}¥{tx.amount.toFixed(2)}
                  </p>
                  <p className="font-label text-xs text-muted-foreground mt-1">
                    {new Date(tx.createdAt).toLocaleDateString("zh-CN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CreatorRevenuePage;