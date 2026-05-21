interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-6">
          <span className="font-semibold">Frontend App</span>
          <nav className="ml-8 flex gap-6 text-sm">
                      </nav>
        </div>
      </header>
      <main className="container px-6 py-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;
