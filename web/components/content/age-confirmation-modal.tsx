"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AgeConfirmationModalProps {
  open: boolean;
  onConfirm: () => void;
  onBack: () => void;
}

export function AgeConfirmationModal({ open, onConfirm, onBack }: AgeConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onBack()}>
      <DialogContent className="max-w-[320px] text-center border-primary/30">
        <DialogHeader>
          <div className="text-5xl mb-4">🔐</div>
          <DialogTitle className="font-heading text-2xl text-primary">
            年龄确认
          </DialogTitle>
          <DialogDescription className="font-body text-[13px] leading-relaxed text-muted-foreground">
            此内容被标记为 18+ 限制级内容<br />请确认您已年满 18 周岁
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-3 mt-2">
          <Button variant="ghost" className="flex-1 font-body" onClick={onBack}>
            返回
          </Button>
          <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-body" onClick={onConfirm}>
            我已满 18 岁
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}