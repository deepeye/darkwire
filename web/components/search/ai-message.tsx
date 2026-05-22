"use client";

interface AiMessageProps {
  role: "user" | "bot";
  children: React.ReactNode;
}

export function AiMessage({ role, children }: AiMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`max-w-[85%] font-body text-[13px] leading-relaxed ${
        isUser
          ? "self-end bg-primary/80 text-primary-foreground rounded-lg rounded-br-sm"
          : "self-start bg-card border border-border/50 rounded-lg rounded-bl-sm"
      } px-3 py-2`}
    >
      {children}
    </div>
  );
}