export interface RevenueSummary {
  totalEarnings: number;
  availableBalance: number;
  pendingIncome: number;
}

export interface Transaction {
  id: string;
  type: "earnings" | "withdrawal";
  amount: number;
  status: "completed" | "pending" | "failed";
  description: string;
  createdAt: string;
}

export interface Withdrawal {
  id: string;
  amount: number;
  method: "bank" | "alipay" | "wechat";
  status: "completed" | "pending" | "failed";
  createdAt: string;
}