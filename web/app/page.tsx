import Link from "next/link";
import { ROUTES } from "@/constants";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold tracking-tight">Frontend App</h1>
        <p className="mt-4 text-muted-foreground">
          A full-stack Next.js application built with modern tools.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href={ROUTES.LOGIN}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Sign In
          </Link>
          <Link
            href={ROUTES.DASHBOARD}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
