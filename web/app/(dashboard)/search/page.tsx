"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { searchContent } from "@/lib/api/content";
import { FeedCard } from "@/components/feed/feed-card";
import { FeedCardSkeleton } from "@/components/feed/feed-card-skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import { AiChat } from "@/components/search/ai-chat";

type SearchMode = "discover" | "chat";

const AISearchPage = () => {
  const [mode, setMode] = useState<SearchMode>("discover");
  const [query, setQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const resultsQuery = useQuery({
    queryKey: contentKeys.search(searchQuery, 1),
    queryFn: () => searchContent(searchQuery, 1).then((res) => res.data),
    enabled: searchQuery.length > 0,
  });

  const handleSearch = () => {
    if (query.trim()) {
      setSearchQuery(query.trim());
    }
  };

  if (mode === "chat") {
    return (
      <div className="container px-6 py-8">
        <AiChat onBack={() => setMode("discover")} onSearch={(q) => setSearchQuery(q)} />
        {/* Show search results below chat when available */}
        {resultsQuery.data && resultsQuery.data.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {resultsQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="container px-6 py-8 space-y-8">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-bold">AI 智能搜索</h1>
        <p className="text-muted-foreground font-body">
          输入关键词，发现猎奇世界的隐藏宝藏
        </p>
      </div>

      {/* AI Search Card — entry to chat mode */}
      <button
        onClick={() => setMode("chat")}
        className="w-full max-w-2xl p-5 rounded-lg bg-gradient-to-br from-card to-muted/50 border border-primary/30 hover:border-primary/60 transition-colors text-left relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,206,209,0.08),transparent)] pointer-events-none" />
        <div className="flex items-center gap-1 font-label text-[10px] font-semibold uppercase tracking-widest text-primary mb-2">
          <Sparkles className="h-3 w-3" />
          AI 智能检索
        </div>
        <p className="font-heading text-lg">描述你想看的内容</p>
        <p className="font-body text-[13px] text-muted-foreground mt-1">让 AI 带你在猎奇世界中精准定位</p>
      </button>

      {/* Keyword search */}
      <div className="flex gap-3 max-w-2xl">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="搜索内容、话题、创作者..."
          className="font-body"
        />
        <Button
          onClick={handleSearch}
          className="bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-2"
        >
          <Search className="h-4 w-4" />
          搜索
        </Button>
      </div>

      {/* Results */}
      {searchQuery && resultsQuery.isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <FeedCardSkeleton key={i} />)}
        </div>
      )}
      {resultsQuery.data && resultsQuery.data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resultsQuery.data.map((item) => <FeedCard key={item.id} item={item} />)}
        </div>
      )}
      {searchQuery && resultsQuery.data && resultsQuery.data.length === 0 && (
        <p className="text-muted-foreground font-body text-center py-12">
          未找到相关内容，试试其他关键词
        </p>
      )}
    </div>
  );
};

export default AISearchPage;