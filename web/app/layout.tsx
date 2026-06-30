import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/providers";
import { MswInit } from "@/app/msw-init";
import { Toaster } from "@/components/ui/sonner";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "觅奇",
    template: "%s | 觅奇",
  },
  description: "猎奇内容聚合平台 — 探索未知，发现神秘",
  icons: { icon: "/favicon.svg" },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} font-body antialiased`}
      >
        <Providers>
          <MswInit>{children}</MswInit>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
};

export default RootLayout;