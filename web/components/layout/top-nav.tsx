"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth";
import { ROUTES } from "@/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, LogOut, Settings, User } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function TopNav() {
  const { user, isAuthenticated, clearUser } = useAuthStore();

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-[24px] dark:bg-[rgba(13,13,43,0.6)]">
      <div className="container flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href={ROUTES.HOME} className="font-heading text-xl font-bold tracking-tight">
            觅奇
          </Link>
          <nav className="hidden md:flex gap-6 text-sm font-body">
            <Link
              href={ROUTES.HOME}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              首页
            </Link>
            <Link
              href={ROUTES.EXPLORE}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              探索
            </Link>
            <Link
              href={ROUTES.SEARCH}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              AI 搜索
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={ROUTES.SEARCH}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search className="h-5 w-5" />
          </Link>

          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer">
                  <AvatarImage src={user.avatarUrl ?? ""} alt={user.name} />
                  <AvatarFallback className="font-label text-xs">
                    {user.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="font-body">
                <DropdownMenuItem asChild>
                  <Link href={`${ROUTES.USER}/${user.id}`}>
                    <User className="mr-2 h-4 w-4" />
                    个人主页
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={ROUTES.CREATOR_DATA}>
                    <Settings className="mr-2 h-4 w-4" />
                    创作者中心
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <ThemeToggle />
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={clearUser}>
                  <LogOut className="mr-2 h-4 w-4" />
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href={ROUTES.LOGIN}
              className="rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors font-body"
            >
              登录
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}