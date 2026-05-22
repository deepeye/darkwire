"use client";

import { useState, useRef, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { AiMessage } from "./ai-message";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

interface AiChatProps {
  onBack: () => void;
}

interface ChatMsg {
  role: "user" | "bot";
  text: string;
}

const INITIAL_BOT_MSG = "你好，我是觅奇 AI 助手。告诉我你想看什么，我会在猎奇世界中为你精准定位。";

export function AiChat({ onBack }: AiChatProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([{ role: "bot", text: INITIAL_BOT_MSG }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: `为您找到关于「${userMsg}」的相关内容，共 47 条\n\n查看搜索结果 ↓`,
        },
      ]);
      queryClient.invalidateQueries({ queryKey: contentKeys.search(userMsg, 1) });
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-140px)]">
      {/* Back button */}
      <button
        onClick={onBack}
        className="font-body text-sm text-muted-foreground hover:text-foreground mb-2"
      >
        ← 返回发现模式
      </button>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 flex flex-col gap-4 overflow-y-auto px-4 py-2">
        {messages.map((msg, i) => (
          <AiMessage key={i} role={msg.role}>
            {msg.text}
          </AiMessage>
        ))}
        {isTyping && (
          <AiMessage role="bot">
            正在理解您的需求...
            <span className="inline-block w-[2px] h-[14px] bg-primary ml-1 animate-pulse" />
          </AiMessage>
        )}
      </div>

      {/* Input */}
      <div className="sticky bottom-0 flex gap-2 p-3 bg-card border-t border-border/50">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="继续追问，如「只看视频」「找更恐怖的」..."
          className="font-body text-sm flex-1"
        />
        <Button
          onClick={handleSend}
          disabled={!input.trim()}
          className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 font-body"
        >
          <Send className="h-4 w-4" />
          发送
        </Button>
      </div>
    </div>
  );
}