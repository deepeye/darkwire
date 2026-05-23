import { TopNav } from "@/components/layout/top-nav";
import { FilmGrain } from "@/components/effects/film-grain";
import { Vignette } from "@/components/effects/vignette";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen">
      <FilmGrain />
      <Vignette />
      <TopNav />
      <main>{children}</main>
    </div>
  );
};

export default DashboardLayout;