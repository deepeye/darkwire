import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function FeedCardSkeleton() {
  return (
    <Card className="overflow-hidden rounded-lg bg-card">
      <Skeleton className="aspect-video w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-20 rounded-sm" />
        <Skeleton className="h-5 w-full rounded-sm" />
        <Skeleton className="h-5 w-3/4 rounded-sm" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-24 rounded-sm" />
          <Skeleton className="h-3 w-32 rounded-sm" />
        </div>
      </div>
    </Card>
  );
}