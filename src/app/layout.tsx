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
import { ParticleTerrainBackground } from "@/components/fx/ParticleTerrainBackground";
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
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${robotoMono.variable}`}
    >
      <head>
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
          <ParticleTerrainBackground />
          {/* 1px Technical Grid Overlay */}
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
          <main id="main-content" className="relative z-20 min-h-screen pt-16">{children}</main>
          <Footer />
        </OSProvider>
      </body>
    </html>
  );
}
