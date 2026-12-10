import type { Metadata } from "next";
import { Space_Grotesk, Roboto_Mono } from "next/font/google";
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

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "DIGINEXAI // Archive Terminal V2030",
  description:
    "Six specialized AI platforms unified into one operating mind. Explore the DiginexAI archive, chapters, and local biometric terminal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${robotoMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          href={assetPath("/media/DGNI_INTRO_final.mp4")}
          as="video"
          type="video/mp4"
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
        <OSProvider>
          <BootOverlay />
          <LiquidBg />
          {/* 1px Technical Grid Overlay & Drifting Glow Orbs */}
          <div
            aria-hidden="true"
            className="tech-grid-overlay pointer-events-none fixed inset-0 z-[1]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
          >
            <div
              className="orb-drift absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#AD8AFF]/20"
              style={{ filter: "blur(100px)" }}
            />
            <div
              className="orb-drift absolute -right-24 bottom-24 h-80 w-80 rounded-full bg-[#00D4AA]/15"
              style={{ filter: "blur(100px)", animationDelay: "-6s" }}
            />
          </div>
          <LensSemicircles />
          <GlitchOverlay />
          <Header />
          <ThemePrismButton />
          <SiteDrawer />
          <FpsOverlay />
          <main className="relative z-20 min-h-screen pt-16">{children}</main>
          <Footer />
        </OSProvider>
      </body>
    </html>
  );
}
