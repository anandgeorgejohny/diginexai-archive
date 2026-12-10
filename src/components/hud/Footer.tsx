"use client";

import React, { useEffect, useState } from "react";

export function Footer() {
  const [timecode, setTimecode] = useState("26:05:00");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      setTimecode(`${hh}:${mm}:${ss}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative z-20 border-t border-current/15 bg-[var(--c-surface-bg)] px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-[1680px] flex-col justify-between gap-6 md:flex-row md:items-end">
        {/* Bottom-Left HUD Cluster (SixElements equivalent) */}
        <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.2em]">
          {/* Barcode SVG */}
          <svg
            width="44"
            height="18"
            viewBox="0 0 44 18"
            fill="currentColor"
            aria-hidden="true"
            className="opacity-70"
          >
            <rect x="0" y="0" width="2" height="18" />
            <rect x="4" y="0" width="1" height="18" />
            <rect x="7" y="0" width="3" height="18" />
            <rect x="13" y="0" width="1" height="18" />
            <rect x="16" y="0" width="2" height="18" />
            <rect x="21" y="0" width="4" height="18" />
            <rect x="27" y="0" width="1" height="18" />
            <rect x="30" y="0" width="2" height="18" />
            <rect x="35" y="0" width="3" height="18" />
            <rect x="41" y="0" width="2" height="18" />
          </svg>

          {/* 4-point glyph */}
          <span className="text-sm text-[#AD8AFF]">✦</span>

          {/* Concentric target */}
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current/40">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </span>

          <span className="opacity-75">{timecode}</span>
          <span className="opacity-65">DIGINEX / V2030 1125</span>
          <span className="text-[#AD8AFF]">INTELLIGENCE BEYOND LIMITS</span>
        </div>

        {/* Right: Copyright & Geo-Coords */}
        <div className="flex flex-col items-start gap-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-65 md:items-end">
          <span>25.077250°, 55.309270° // DUBAI CORE</span>
          <span>© 2026–2030 DIGINEXAI. ALL RIGHTS RESERVED.</span>
        </div>
      </div>

      {/* Full-width monospace disclaimer */}
      <div className="mx-auto mt-6 max-w-[1680px] border-t border-current/10 pt-4 font-mono text-[9px] uppercase tracking-[0.18em] opacity-45">
        DIGINEXAI ARCHIVE TERMINAL — SIX SPECIALIZED PLATFORMS UNIFIED INTO ONE OPERATING MIND. ALL BIOMETRIC & OPTICAL CALIBRATION STREAMS RUN 100% LOCALLY IN YOUR BROWSER WITH ZERO SERVER UPLOADS.
      </div>
    </footer>
  );
}
