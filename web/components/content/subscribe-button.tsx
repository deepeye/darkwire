"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, UserCheck } from "lucide-react";

interface SubscribeButtonProps {
  authorName: string;
  subscriberCount: number;
  isSubscribed?: boolean;
}

export function SubscribeButton({ authorName, subscriberCount, isSubscribed = false }: SubscribeButtonProps) {
  const [subscribed, setSubscribed] = useState(isSubscribed);

  return (
    <Button
      variant={subscribed ? "outline" : "default"}
      size="sm"
      onClick={() => setSubscribed(!subscribed)}
      className={`font-body gap-1.5 ${
        subscribed
          ? "text-muted-foreground"
          : "bg-primary text-primary-foreground hover:bg-primary/90"
      }`}
    >
      {subscribed ? <UserCheck className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
      {subscribed ? "已关注" : `关注 ${authorName}`}
      <span className="font-label text-xs text-muted-foreground">
        {(subscriberCount / 1000).toFixed(1)}k
      </span>
    </Button>
  );
}