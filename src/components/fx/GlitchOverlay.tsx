"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/os/OSProvider";

export function GlitchOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const { glitchActive } = useOS();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let frame = 0;
    let raf = 0;
    const maxFrames = glitchActive ? 22 : 14;

    const burst = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (frame < maxFrames) {
        const slices = glitchActive ? 14 : 5;
        for (let i = 0; i < slices; i++) {
          const y = Math.random() * canvas.height;
          const h = 1 + Math.random() * (glitchActive ? 14 : 6);
          ctx.fillStyle =
            i % 2 === 0
              ? `rgba(173, 138, 255, ${glitchActive ? 0.28 : 0.14})`
              : `rgba(255, 153, 0, ${glitchActive ? 0.18 : 0.09})`;
          ctx.fillRect(0, y, canvas.width, h);
        }
        raf = requestAnimationFrame(burst);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    burst();
    return () => cancelAnimationFrame(raf);
  }, [pathname, glitchActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
