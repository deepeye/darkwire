"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { withdrawalSchema, type WithdrawalFormValues } from "@/lib/validations/creator";
import { revenueKeys } from "@/lib/api/query-keys";
import { fetchTransactions } from "@/lib/api/revenue";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

const methodLabels: Record<string, string> = {
  bank: "银行卡",
  alipay: "支付宝",
  wechat: "微信",
};

const withdrawalStatusColors: Record<string, string> = {
  completed: "bg-green-500/20 text-green-500 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  failed: "bg-red-500/20 text-red-500 border-red-500/30",
};

const withdrawalStatusLabels: Record<string, string> = {
  completed: "已完成",
  pending: "待处理",
  failed: "失败",
};

const CreatorWithdrawalPage = () => {
  const form = useForm<WithdrawalFormValues>({
    resolver: zodResolver(withdrawalSchema),
    defaultValues: { amount: 0, method: undefined },
  });

  const withdrawalMutation = useMutation({
    mutationFn: async (values: WithdrawalFormValues) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return values;
    },
    onSuccess: () => {
      toast.success("提现申请已提交");
      form.reset();
    },
    onError: () => {
      toast.error("提现失败，请稍后重试");
    },
  });

  const historyQuery = useQuery({
    queryKey: revenueKeys.transactions(1),
    queryFn: () => fetchTransactions(1).then((res) => res.data),
  });

  return (
    <div className="space-y-8">
      <h1 className="font-heading text-2xl font-bold">提现</h1>
      <div className="max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit((values) => withdrawalMutation.mutate(values))} className="space-y-4">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">提现金额</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="输入金额"
                      className="font-body"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="method"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">提现方式</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="font-body">
                        <SelectValue placeholder="选择方式" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="bank" className="font-body">银行卡</SelectItem>
                      <SelectItem value="alipay" className="font-body">支付宝</SelectItem>
                      <SelectItem value="wechat" className="font-body">微信</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-body text-primary" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-body"
              disabled={withdrawalMutation.isPending}
            >
              {withdrawalMutation.isPending ? "提交中..." : "提交提现"}
            </Button>
          </form>
        </Form>
      </div>
      <div className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">提现记录</h2>
        {historyQuery.isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-lg" />)
        ) : historyQuery.data ? (
          <div className="space-y-3">
            {historyQuery.data.withdrawals.map((wd) => (
              <div key={wd.id} className="flex items-center justify-between p-4 rounded-lg bg-card">
                <div className="flex items-center gap-2">
                  <Badge className={`font-label text-xs ${withdrawalStatusColors[wd.status]}`}>
                    {withdrawalStatusLabels[wd.status]}
                  </Badge>
                  <span className="font-body text-sm">{methodLabels[wd.method]}</span>
                </div>
                <div className="text-right">
                  <p className="font-heading font-bold text-red-500">-¥{wd.amount.toFixed(2)}</p>
                  <p className="font-label text-xs text-muted-foreground mt-1">
                    {new Date(wd.createdAt).toLocaleDateString("zh-CN")}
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

export default CreatorWithdrawalPage;