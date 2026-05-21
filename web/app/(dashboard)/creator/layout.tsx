interface CreatorLayoutProps {
  children: React.ReactNode;
}

const CreatorLayout = ({ children }: CreatorLayoutProps) => {
  return (
    <div className="flex">
      <aside className="w-64 min-h-screen border-r border-border p-6">
        <h2 className="font-heading text-lg font-semibold mb-6">创作者中心</h2>
        <nav className="space-y-2">
          {[
            { label: "数据中心", href: "/creator/data" },
            { label: "内容管理", href: "/creator/content" },
            { label: "内容发布", href: "/creator/publish" },
            { label: "收益中心", href: "/creator/revenue" },
            { label: "提现", href: "/creator/withdrawal" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-md px-3 py-2 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
};

export default CreatorLayout;