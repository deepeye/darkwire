"use client";

import { motion } from "framer-motion";

const chars = ["觅", "奇"];

export function LogoReveal() {
  return (
    <div className="flex items-center justify-center gap-0">
      {chars.map((char, i) => (
        <motion.span
          key={char}
          className="font-heading text-5xl md:text-7xl font-bold text-foreground"
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.2, 0.8, 0.2, 1],
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}