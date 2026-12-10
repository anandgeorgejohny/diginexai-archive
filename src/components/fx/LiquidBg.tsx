"use client";

import React, { useEffect, useRef } from "react";
import { useOS } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

export function LiquidBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDarkTheme } = useOS();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const w = 320;
    const h = 180;
    canvas.width = w;
    canvas.height = h;

    let raf = 0;
    let t = 0;

    const render = () => {
      t += 0.008;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = isDarkTheme ? "#050507" : "#F4F4F4";
      ctx.fillRect(0, 0, w, h);

      const x1 = w * (0.5 + 0.25 * Math.sin(t * 0.9));
      const y1 = h * (0.45 + 0.2 * Math.cos(t * 0.7));
      const g1 = ctx.createRadialGradient(x1, y1, 8, x1, y1, w * 0.55);
      g1.addColorStop(
        0,
        isDarkTheme ? "rgba(173, 138, 255, 0.14)" : "rgba(173, 138, 255, 0.16)"
      );
      g1.addColorStop(1, "rgba(173, 138, 255, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const x2 = w * (0.45 + 0.3 * Math.cos(t * 0.6));
      const y2 = h * (0.6 + 0.2 * Math.sin(t * 0.8));
      const g2 = ctx.createRadialGradient(x2, y2, 6, x2, y2, w * 0.45);
      g2.addColorStop(
        0,
        isDarkTheme ? "rgba(217, 217, 217, 0.06)" : "rgba(52, 56, 73, 0.06)"
      );
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      if (!prefersReduced) {
        raf = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, [isDarkTheme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
      />
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        className={`absolute inset-0 h-full w-full object-cover mix-blend-screen transition-opacity duration-500 ${
          isDarkTheme ? "opacity-25" : "opacity-15 invert"
        }`}
      >
        <source src={assetPath("/videos/liquid-video.mp4")} type="video/mp4" />
      </video>
    </div>
  );
}
