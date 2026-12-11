"use client";

import React, { useEffect, useRef } from "react";
import { useOS } from "@/components/os/OSProvider";

export function LiquidBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDarkTheme, phase } = useOS();

  useEffect(() => {
    if (phase === "BOOTING") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const w = 160;
    const h = 90;
    canvas.width = w;
    canvas.height = h;

    let raf = 0;
    let t = 0;
    let lastDraw = 0;

    const render = (now: number) => {
      // Throttle ambient gradient to ~15fps to keep main thread & GPU free
      if (now - lastDraw >= 66 || lastDraw === 0) {
        lastDraw = now;
        t += 0.025;
        ctx.fillStyle = isDarkTheme ? "#050507" : "#F4F4F4";
        ctx.fillRect(0, 0, w, h);

        const x1 = w * (0.5 + 0.25 * Math.sin(t * 0.9));
        const y1 = h * (0.45 + 0.2 * Math.cos(t * 0.7));
        const g1 = ctx.createRadialGradient(x1, y1, 4, x1, y1, w * 0.55);
        g1.addColorStop(
          0,
          isDarkTheme ? "rgba(173, 138, 255, 0.14)" : "rgba(173, 138, 255, 0.16)"
        );
        g1.addColorStop(1, "rgba(173, 138, 255, 0)");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [isDarkTheme, phase]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full object-cover" />
    </div>
  );
}
