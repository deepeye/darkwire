"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constants";

const navItems = [
  { label: "数据中心", href: ROUTES.CREATOR_DATA },
  { label: "内容管理", href: ROUTES.CREATOR_CONTENT },
  { label: "内容发布", href: ROUTES.CREATOR_PUBLISH },
  { label: "收益中心", href: ROUTES.CREATOR_REVENUE },
  { label: "提现", href: ROUTES.CREATOR_WITHDRAWAL },
];

interface CreatorLayoutProps {
  children: React.ReactNode;
}

const CreatorLayout = ({ children }: CreatorLayoutProps) => {
  const pathname = usePathname();

  return (
    <div className="flex">
      <aside className="w-64 min-h-screen border-r border-border p-6">
        <h2 className="font-heading text-lg font-semibold mb-6">创作者中心</h2>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm font-body transition-colors ${
                pathname === item.href
                  ? "bg-accent text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default CreatorLayout;