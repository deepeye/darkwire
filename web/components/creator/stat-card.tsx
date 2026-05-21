import { Card } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
  trend?: number;
}

export function StatCard({ label, value, trend }: StatCardProps) {
  return (
    <Card className="p-6 bg-card hover:border-primary transition-all duration-300 hover:shadow-[inset_0_0_12px_rgba(196,30,58,0.15)]">
      <p className="font-label text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-heading text-2xl font-bold mt-2">{value}</p>
      {trend !== undefined && trend !== 0 && (
        <p className={`mt-1 font-label text-xs ${trend >= 0 ? "text-green-500" : "text-red-500"}`}>
          {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
        </p>
      )}
    </Card>
  );
}