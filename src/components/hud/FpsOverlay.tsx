"use client";

import React, { useEffect, useState } from "react";
import { useOS } from "@/components/os/OSProvider";

export function FpsOverlay() {
  const { fpsOverlayOpen, activeScene, isDarkTheme, toggleFpsOverlay } = useOS();
  const [fps, setFps] = useState(60);
  const [frameMs, setFrameMs] = useState(16.6);

  useEffect(() => {
    if (!fpsOverlayOpen) return;
    let raf = 0;
    let last = performance.now();
    let count = 0;

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      count += 1;
      if (count % 12 === 0 && dt > 0) {
        setFrameMs(Number(dt.toFixed(1)));
        setFps(Math.min(120, Math.round(1000 / dt)));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [fpsOverlayOpen]);

  if (!fpsOverlayOpen) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 right-4 z-50 border border-[#AD8AFF]/60 bg-[#0C0C0C]/90 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md sm:right-8"
    >
      <div className="mb-1 flex items-center justify-between gap-6 border-b border-white/15 pb-1 text-[#AD8AFF]">
        <span>TELEMETRY OVERLAY [CTRL+SHIFT+F]</span>
        <button
          type="button"
          onClick={toggleFpsOverlay}
          className="text-white/60 hover:text-white"
        >
          ×
        </button>
      </div>
      <div>
        ENGINE: WEBGL2 // {fps} FPS ({frameMs} MS)
      </div>
      <div className="text-white/70">
        SCENE: {activeScene} // THEME: {isDarkTheme ? "DARK" : "LIGHT"}
      </div>
    </div>
  );
}
