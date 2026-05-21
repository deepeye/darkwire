"use client";

import type { Category } from "@/types/content";

interface CategoryChipsProps {
  categories: Category[];
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryChips({ categories, selectedId, onSelect }: CategoryChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`rounded-sm px-3 py-1 text-xs font-label uppercase tracking-wider transition-colors ${
          selectedId === null
            ? "bg-secondary text-secondary-foreground"
            : "bg-accent text-muted-foreground hover:text-foreground"
        }`}
      >
        全部
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id === selectedId ? null : cat.id)}
          className={`rounded-sm px-3 py-1 text-xs font-label uppercase tracking-wider transition-colors ${
            selectedId === cat.id
              ? "bg-secondary text-secondary-foreground"
            : "bg-accent text-muted-foreground hover:text-foreground"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}