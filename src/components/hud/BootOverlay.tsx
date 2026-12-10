"use client";

import React, { useEffect, useRef } from "react";
import { useOS } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

export function BootOverlay() {
  const { phase, finishBoot } = useOS();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (phase !== "BOOTING") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      finishBoot();
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // If autoplay is blocked by browser policy, reveal immediately
        finishBoot();
      });
    }
  }, [phase, finishBoot]);

  if (phase !== "BOOTING") return null;

  return (
    <div
      role="dialog"
      aria-label="DigiNexAI Intro Video"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      <video
        ref={videoRef}
        src={assetPath("/media/DGNI_INTRO_final.mp4")}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finishBoot}
        onError={finishBoot}
        className="h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={finishBoot}
        className="chamfer-sm absolute bottom-6 right-6 z-10 border border-white/25 bg-black/65 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-md transition hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
      >
        SKIP INTRO →
      </button>
    </div>
  );
}
