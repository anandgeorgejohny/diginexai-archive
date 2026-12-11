import type { Metadata } from "next";
import "./globals.css";
import { OSProvider } from "@/components/os/OSProvider";
import { BootOverlay } from "@/components/hud/BootOverlay";
import { Header } from "@/components/hud/Header";
import { Footer } from "@/components/hud/Footer";
import { SiteDrawer } from "@/components/hud/SiteDrawer";
import { FpsOverlay } from "@/components/hud/FpsOverlay";
import { ThemePrismButton } from "@/components/hud/ThemePrismButton";
import { LiquidBg } from "@/components/fx/LiquidBg";
import { GlitchOverlay } from "@/components/fx/GlitchOverlay";
import { LensSemicircles } from "@/components/hud/CornerBrackets";
import { assetPath } from "@/lib/asset-path";

export const metadata: Metadata = {
  title: "DiginexAI — Applied AI for Growth, Operations, and Trust",
  description:
    "DiginexAI helps organisations grow the front end, automate the operational core, and govern critical decisions through connected AI-powered systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@300;400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
        <link
          rel="icon"
          href={assetPath("/media/DiginexAI_Brand_Assets/favicon.ico")}
        />
        <link
          rel="apple-touch-icon"
          href={assetPath("/media/DiginexAI_Brand_Assets/favicon-180.png")}
        />
        <link
          rel="preload"
          href={assetPath("/draco/gltf/draco_decoder.wasm")}
          as="fetch"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={assetPath("/models/device-13-opt.glb")}
          as="fetch"
          crossOrigin="anonymous"
          fetchPriority="high"
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#AD8AFF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <OSProvider>
          <BootOverlay />
          <LiquidBg />
          {/* 1px Technical Grid Overlay */}
          <div
            aria-hidden="true"
            className="tech-grid-overlay pointer-events-none fixed inset-0 z-[1]"
          />
          <LensSemicircles />
          <GlitchOverlay />
          <Header />
          <ThemePrismButton />
          <SiteDrawer />
          <FpsOverlay />
          <main id="main-content" className="relative z-20 min-h-screen pt-16">{children}</main>
          <Footer />
        </OSProvider>
      </body>
    </html>
  );
}
