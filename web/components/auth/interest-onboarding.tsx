"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";

const INTEREST_TAGS = [
  { icon: "👻", name: "都市传说" },
  { icon: "🌊", name: "深海探秘" },
  { icon: "🏗️", name: "废弃建筑" },
  { icon: "❓", name: "未解之谜" },
  { icon: "🧗", name: "极限挑战" },
  { icon: "🌀", name: "神秘现象" },
  { icon: "🖤", name: "暗黑历史" },
  { icon: "🛸", name: "UFO目击" },
  { icon: "🧬", name: "科学怪谭" },
  { icon: "⚰️", name: "古墓探险" },
  { icon: "🎨", name: "诡异艺术" },
  { icon: "🕸️", name: "暗网揭秘" },
  { icon: "🧟", name: "基因变异" },
  { icon: "⚡", name: "极端自然" },
  { icon: "📷", name: "诡异影像" },
  { icon: "🗺️", name: "禁区地图" },
  { icon: "🔮", name: "超自然" },
  { icon: "⚗️", name: "炼金术" },
];

export function InterestOnboarding() {
  const [selected, setSelected] = useState<Set<string>>(new Set(["都市传说", "深海探秘", "未解之谜"]));
  const router = useRouter();

  const toggleTag = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const canProceed = selected.size >= 3;

  return (
    <div className="px-6 py-8 max-w-lg mx-auto">
      <h1 className="font-heading text-2xl font-bold mb-2">选择你的兴趣</h1>
      <p className="font-body text-[13px] text-muted-foreground mb-6">
        至少选择 3 个，帮助我们为你推荐最对味的内容
      </p>

      {/* Tag grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {INTEREST_TAGS.map((tag) => {
          const isActive = selected.has(tag.name);
          return (
            <button
              key={tag.name}
              onClick={() => toggleTag(tag.name)}
              className={`flex flex-col items-center gap-2 py-4 px-2 rounded-md border text-[12px] transition-colors relative ${
                isActive
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-card border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              <span className="text-2xl">{tag.icon}</span>
              <span className="font-body">{tag.name}</span>
              {isActive && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/30 flex items-center justify-center text-[10px]">
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Button
        onClick={() => router.push(ROUTES.HOME)}
        disabled={!canProceed}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body mb-3"
      >
        进入觅奇
      </Button>
      <Button
        variant="ghost"
        onClick={() => router.push(ROUTES.HOME)}
        className="w-full font-body text-[12px] text-muted-foreground"
      >
        跳过
      </Button>
      <p className="text-center mt-2 font-body text-[11px] text-muted-foreground">
        跳过后推荐内容可能不够精准，可在设置中补充
      </p>
    </div>
  );
}