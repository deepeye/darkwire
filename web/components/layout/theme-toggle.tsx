"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenuItem
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="font-body"
    >
      <Sun className="mr-2 h-4 w-4" />
      <Moon className="mr-2 h-4 w-4 hidden dark:block" />
      <span className="dark:hidden">切换至暗色</span>
      <span className="hidden dark:inline">切换至亮色</span>
    </DropdownMenuItem>
  );
}