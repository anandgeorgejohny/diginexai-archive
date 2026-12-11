"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

export function BootOverlay() {
  const { phase, finishBoot, isMuted, setAudioMuted, unlockAudio } = useOS();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoMuted, setVideoMuted] = useState(false);
  const [blockedByPolicy, setBlockedByPolicy] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);

  const isMutedRef = useRef(isMuted);
  const unlockAudioRef = useRef(unlockAudio);
  isMutedRef.current = isMuted;
  unlockAudioRef.current = unlockAudio;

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

    let cancelled = false;
    setIsBuffering(true);
    video.currentTime = 0;

    const startPlayback = async () => {
      if (isMutedRef.current) {
        video.muted = true;
        setVideoMuted(true);
        setBlockedByPolicy(false);
        try {
          await video.play();
        } catch {
          if (!cancelled) finishBoot();
        }
        return;
      }

      // Attempt unmuted autoplay first (succeeds after gesture e.g. REBOOT, or when permitted)
      video.muted = false;
      video.volume = 1;
      try {
        await video.play();
        if (cancelled) return;
        setVideoMuted(false);
        setBlockedByPolicy(false);
        unlockAudioRef.current();
      } catch {
        if (cancelled) return;
        // Browser autoplay policy blocked unmuted playback: play muted and prompt user to unmute
        video.muted = true;
        setVideoMuted(true);
        setBlockedByPolicy(true);
        try {
          await video.play();
        } catch {
          if (!cancelled) finishBoot();
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [phase, finishBoot]);

  // Automatically unmute video + OS audio on any keypress or pointerdown if browser blocked autoplay
  useEffect(() => {
    if (phase !== "BOOTING" || !videoMuted || !blockedByPolicy) return;

    const handleGesture = () => {
      const video = videoRef.current;
      if (video) {
        video.muted = false;
        video.volume = 1;
        if (video.paused) video.play().catch(() => {});
      }
      setVideoMuted(false);
      setBlockedByPolicy(false);
      setAudioMuted(false);
    };

    window.addEventListener("keydown", handleGesture, { once: true });
    return () => window.removeEventListener("keydown", handleGesture);
  }, [phase, videoMuted, blockedByPolicy, setAudioMuted]);

  if (phase !== "BOOTING") return null;

  const enableVideoAudio = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      if (video.paused) {
        video.play().catch(() => {});
      }
    }
    setVideoMuted(false);
    setBlockedByPolicy(false);
    setAudioMuted(false);
  };

  const toggleVideoAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (videoMuted) {
      enableVideoAudio();
      return;
    }
    if (video) {
      video.muted = true;
    }
    setVideoMuted(true);
    setBlockedByPolicy(false);
    setAudioMuted(true);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isMutedRef.current) {
      unlockAudio();
    }
    finishBoot();
  };

  return (
    <div
      role="dialog"
      aria-label="DigiNexAI Intro Video"
      onClick={() => {
        if (videoMuted) enableVideoAudio();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black ${
        videoMuted ? "cursor-pointer" : ""
      }`}
    >
      {isBuffering && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="animate-pulse font-mono text-xs uppercase tracking-[0.26em] text-[#AD8AFF]/80">
            INITIALIZING DIGINEX OS...
          </span>
        </div>
      )}

      <video
        ref={videoRef}
        src={assetPath("/media/DGNI_INTRO_final.mp4")}
        playsInline
        disablePictureInPicture
        preload="auto"
        onPlaying={() => setIsBuffering(false)}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => {
          setIsBuffering(false);
          const v = videoRef.current;
          if (v && v.paused && !v.ended) {
            v.play().catch(() => {});
          }
        }}
        onEnded={finishBoot}
        onError={finishBoot}
        className="h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={toggleVideoAudio}
        aria-label={videoMuted ? "Enable intro audio" : "Mute intro audio"}
        className={`chamfer-sm absolute bottom-6 left-6 z-10 flex items-center gap-2 border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] backdrop-blur-md transition-all ${
          videoMuted
            ? "border-[#AD8AFF]/80 bg-[#AD8AFF]/15 text-white shadow-[0_0_20px_rgba(173,138,255,0.35)] hover:bg-[#AD8AFF] hover:text-black"
            : "border-white/25 bg-black/65 text-white/85 hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
        }`}
      >
        {videoMuted && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 -top-1 flex h-2.5 w-2.5"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#AD8AFF] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#AD8AFF]" />
          </span>
        )}
        {videoMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-[#AD8AFF]" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#AD8AFF]" />
        )}
        <span>
          {videoMuted
            ? blockedByPolicy
              ? "TAP ANYWHERE FOR AUDIO"
              : "ENABLE AUDIO"
            : "AUDIO ON"}
        </span>
      </button>

      <button
        type="button"
        onClick={handleSkip}
        className="chamfer-sm absolute bottom-6 right-6 z-10 border border-white/25 bg-black/65 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-md transition hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
      >
        SKIP INTRO →
      </button>
    </div>
  );
}
