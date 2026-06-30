"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FogParticles } from "@/components/effects/fog-particles";
import { Spotlight } from "@/components/effects/spotlight";
import { LogoReveal } from "@/components/hero/logo-reveal";
import { useQuery } from "@tanstack/react-query";
import { contentKeys } from "@/lib/api/query-keys";
import { fetchFeed } from "@/lib/api/content";
import { FeaturedCard } from "@/components/feed/featured-card";
import Link from "next/link";
import { ROUTES } from "@/constants";

export function HeroSection() {
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") ?? undefined;
  const featuredQuery = useQuery({
    queryKey: contentKeys.feedList(1, 1, categoryId),
    queryFn: () => fetchFeed(1, 1, categoryId).then((res) => res.data[0]),
  });

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <FogParticles />
      <Spotlight />
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <LogoReveal />
        <motion.p
          className="font-body text-lg text-muted-foreground max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        >
          探索未知，发现神秘
        </motion.p>
        <motion.div
          className="mt-4 w-full max-w-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {featuredQuery.data ? (
            <FeaturedCard item={featuredQuery.data} />
          ) : (
            <Link
              href={ROUTES.EXPLORE}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-8 py-3 font-body text-foreground hover:border-primary hover:bg-card/80 transition-all"
              style={{ transitionDuration: "400ms", transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }}
            >
              探索未知
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}