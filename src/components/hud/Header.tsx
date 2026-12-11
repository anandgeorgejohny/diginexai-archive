"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/os/OSProvider";
import { HeaderCompass } from "./HeaderCompass";

const NAV_ITEMS = [
  { href: "/vision", label: "VISION" },
  { href: "/ecosystem", label: "ECOSYSTEM" },
  { href: "/archive", label: "ARCHIVE_09" },
];

export function Header() {
  const pathname = usePathname();
  const { isMuted, audioUnlocked, toggleMute, setDrawerOpen, rebootOS } =
    useOS();
  const eqCanvasRef = useRef<HTMLCanvasElement>(null);
  const audioActive = !isMuted && audioUnlocked;

  useEffect(() => {
    const canvas = eqCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;

    const draw = () => {
      t += 0.14;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const bars = 6;
      const barW = 2;
      const gap = 2;
      for (let i = 0; i < bars; i++) {
        const h = !audioActive
          ? 2
          : 3 + Math.abs(Math.sin(t + i * 0.9)) * (canvas.height - 4);
        ctx.fillStyle = !audioActive ? "rgba(173,138,255,0.4)" : "#AD8AFF";
        ctx.fillRect(i * (barW + gap), canvas.height - h, barW, h);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [audioActive]);

  return (
    <header className="fixed left-0 right-0 top-0 z-30 border-b border-current/10 bg-[var(--c-surface-bg)]/80 backdrop-blur-md transition-colors duration-300">
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar absolute bottom-0 left-0 h-[2px] w-full bg-[#AD8AFF]"
      />

      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-4 sm:px-8">
        {/* Left: Brand + Mute/Equalizer */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-sans text-sm font-bold tracking-[0.18em] sm:text-base"
          >
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#AD8AFF]" />
            <span>DIGINEXAI</span>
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
            <span>
              {isMuted ? "MUTED" : "AUDIO ON"}
            </span>
          </button>
        </div>

        {/* Center: Telemetry Compass */}
        <HeaderCompass />

        {/* Right: Chapter Nav + Deploy CTA + Drawer */}
        <div className="flex items-center gap-3 sm:gap-5">
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`chamfer-sm px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all ${
                    active
                      ? "bg-[#AD8AFF]/20 text-[#AD8AFF] ring-1 ring-[#AD8AFF]/50"
                      : "opacity-70 hover:bg-current/5 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/deploy"
            className="chamfer hidden bg-[var(--c-surface-ink)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--c-surface-bg)] transition-colors hover:bg-[#AD8AFF] hover:text-[#000000] sm:inline-flex"
          >
            DEPLOY CORE
          </Link>

          <button
            type="button"
            onClick={rebootOS}
            aria-label="Replay interactive boot sequence"
            className="hidden border border-current/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-75 transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF] hover:opacity-100 sm:inline-flex"
          >
            REBOOT
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open index navigation"
            className="chamfer-sm flex items-center gap-2 border border-current/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-[#FF9900] hover:text-[#FF9900]"
          >
            <span>INDEX</span>
            <span className="text-[9px] text-[#AD8AFF]">◈</span>
          </button>
        </div>
      </div>
    </header>
  );
}
