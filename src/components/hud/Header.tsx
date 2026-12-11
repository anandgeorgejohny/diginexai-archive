"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/os/OSProvider";
import { HeaderCompass } from "./HeaderCompass";
import { assetPath } from "@/lib/asset-path";

const NAV_ITEMS = [
  { href: "/growth", label: "Growth Engine" },
  { href: "/engineering", label: "Engineering" },
  { href: "/esg-regtech", label: "ESG & RegTech" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { isMuted, audioUnlocked, toggleMute, setDrawerOpen, rebootOS, isDarkTheme } = useOS();
  const eqCanvasRef = useRef<HTMLCanvasElement>(null);

  const audioActive = !isMuted && audioUnlocked;

  useEffect(() => {
    const canvas = eqCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const bars = 6;
      const barW = 2;
      const gap = 2;
      for (let i = 0; i < bars; i++) {
        ctx.fillStyle = "rgba(173,138,255,0.4)";
        ctx.fillRect(i * (barW + gap), canvas.height - 2, barW, 2);
      }
    };

    if (!audioActive) {
      drawStatic();
      return;
    }

    const draw = () => {
      t += 0.14;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const bars = 6;
      const barW = 2;
      const gap = 2;
      for (let i = 0; i < bars; i++) {
        const h = 3 + Math.abs(Math.sin(t + i * 0.9)) * (canvas.height - 4);
        ctx.fillStyle = "#AD8AFF";
        ctx.fillRect(i * (barW + gap), canvas.height - h, barW, h);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [audioActive]);

  return (
    <header className="fixed left-0 right-0 top-0 z-30 border-b border-current/10 bg-[var(--c-surface-bg)]/85 backdrop-blur-md transition-colors duration-300">
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar absolute bottom-0 left-0 h-[2px] w-full bg-[#AD8AFF]"
      />

      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-3 px-4 sm:px-8">
        {/* Left: Brand + Audio */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="flex items-center gap-2 font-sans text-sm font-bold tracking-[0.18em] sm:text-base"
          >
            <img
              src={assetPath("/media/LOGO-FINAL.png")}
              alt="DiginexAI"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <button
            type="button"
            data-audio-toggle="true"
            onClick={toggleMute}
            aria-label={
              audioActive
                ? "Mute ambient audio"
                : !isMuted
                  ? "Enable ambient audio"
                  : "Unmute ambient audio"
            }
            className={`relative flex items-center gap-2 rounded-none border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-all hover:border-[#AD8AFF] hover:text-[#AD8AFF] ${
              !isMuted && !audioUnlocked
                ? "border-[#AD8AFF]/70 text-[#AD8AFF] shadow-[0_0_14px_rgba(173,138,255,0.28)]"
                : "border-current/15"
            }`}
          >
            {!isMuted && !audioUnlocked && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -top-1 flex h-2 w-2"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AD8AFF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#AD8AFF]" />
              </span>
            )}
            <canvas
              ref={eqCanvasRef}
              width={22}
              height={12}
              aria-hidden="true"
            />
            <span>{isMuted ? "MUTED" : "AUDIO ON"}</span>
          </button>
        </div>

        {/* Center: Telemetry Compass (only on xl+ so nav fits cleanly) */}
        <div className="hidden 2xl:block">
          <HeaderCompass />
        </div>

        {/* Right: Recommended 3-Engine Nav + Assessment CTA + Drawer */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`chamfer-sm whitespace-nowrap px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "bg-[#AD8AFF]/20 text-[#AD8AFF] ring-1 ring-[#AD8AFF]/50"
                      : "opacity-75 hover:bg-current/5 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/assessment"
            className="chamfer hidden whitespace-nowrap bg-[var(--c-surface-ink)] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--c-surface-bg)] transition-colors hover:bg-[#AD8AFF] hover:text-[#000000] sm:inline-flex"
          >
            Start a Strategic Assessment
          </Link>

          <button
            type="button"
            onClick={rebootOS}
            aria-label="Replay intro video"
            className="hidden border border-current/15 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] opacity-70 transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF] hover:opacity-100 md:inline-flex"
          >
            REBOOT
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="chamfer-sm flex items-center gap-2 border border-current/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-[#D4A047] hover:text-[#D4A047]"
          >
            <span>MENU</span>
            <span className="text-[9px] text-[#AD8AFF]">◈</span>
          </button>
        </div>
      </div>
    </header>
  );
}
