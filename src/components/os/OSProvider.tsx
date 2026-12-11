"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type OSPhase = "BOOTING" | "READY";
export type SceneId = "CORE" | "REEVES" | "VOSS";

interface OSContextValue {
  phase: OSPhase;
  finishBoot: () => void;
  rebootOS: () => void;
  isMuted: boolean;
  audioUnlocked: boolean;
  toggleMute: () => void;
  setAudioMuted: (muted: boolean) => void;
  unlockAudio: () => void;
  isDarkTheme: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  activeScene: SceneId;
  changeScene: (scene: SceneId) => void;
  glitchActive: boolean;
  fpsOverlayOpen: boolean;
  toggleFpsOverlay: () => void;
  toggleThemeWithReveal: (x: number, y: number) => void;
}

const OSContext = createContext<OSContextValue | null>(null);

const DARK_ROUTES = [
  "/growth",
  "/engineering",
  "/esg-regtech",
  "/operating-model",
  "/deploy",
  "/vision",
  "/ecosystem",
];
const TARGET_AMBIENT_GAIN = 0.16;

export function OSProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<OSPhase>("BOOTING");
  const [isMuted, setIsMuted] = useState(false);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeScene, setActiveScene] = useState<SceneId>("CORE");
  const [glitchActive, setGlitchActive] = useState(false);
  const [fpsOverlayOpen, setFpsOverlayOpen] = useState(false);
  const [manualTheme, setManualTheme] = useState<"light" | "dark" | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const isMutedRef = useRef(isMuted);
  const audioUnlockedRef = useRef(audioUnlocked);
  isMutedRef.current = isMuted;
  audioUnlockedRef.current = audioUnlocked;

  const routeDefaultDark =
    DARK_ROUTES.some((r) => pathname?.startsWith(r)) ||
    (pathname === "/" && activeScene !== "CORE");

  const isDarkTheme =
    manualTheme !== null ? manualTheme === "dark" : routeDefaultDark;

  const toggleThemeWithReveal = useCallback(
    (x: number, y: number) => {
      const nextMode: "light" | "dark" = isDarkTheme ? "light" : "dark";
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!doc.startViewTransition || prefersReduced) {
        setManualTheme(nextMode);
        return;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        setManualTheme(nextMode);
        document.documentElement.setAttribute("data-theme", nextMode);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    },
    [isDarkTheme]
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDarkTheme ? "dark" : "light"
    );
  }, [isDarkTheme]);

  // Restore Ctrl+Shift+F FPS overlay state from localStorage
  useEffect(() => {
    try {
      if (localStorage.getItem("diginex.fpsOverlayOpen") === "1") {
        setFpsOverlayOpen(true);
      }
    } catch {
      // ignore
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        setFpsOverlayOpen((prev) => {
          const next = !prev;
          try {
            localStorage.setItem("diginex.fpsOverlayOpen", next ? "1" : "0");
          } catch {
            // ignore
          }
          return next;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleFpsOverlay = useCallback(() => {
    setFpsOverlayOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("diginex.fpsOverlayOpen", next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // glitchTransition with onPeak swap
  const changeScene = useCallback(
    (nextScene: SceneId) => {
      if (nextScene === activeScene) return;
      setGlitchActive(true);
      setTimeout(() => {
        setActiveScene(nextScene);
      }, 150);
      setTimeout(() => {
        setGlitchActive(false);
      }, 360);
    },
    [activeScene]
  );

  const startAmbientAudio = useCallback(() => {
    if (audioCtxRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);

    const sharedFilter = ctx.createBiquadFilter();
    sharedFilter.type = "lowpass";
    sharedFilter.frequency.value = 720;
    sharedFilter.Q.value = 1.2;
    sharedFilter.connect(masterGain);

    // Subtle LFO sweep so the ambient pad breathes organically
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain);
    lfoGain.connect(sharedFilter.frequency);
    lfo.start();

    const voices: Array<{
      freq: number;
      type: OscillatorType;
      gain: number;
      detune: number;
    }> = [
      { freq: 110, type: "sine", gain: 0.45, detune: 0 },
      { freq: 164.81, type: "triangle", gain: 0.24, detune: -4 },
      { freq: 220, type: "sine", gain: 0.22, detune: 4 },
      { freq: 277.18, type: "sine", gain: 0.12, detune: 6 },
      { freq: 329.63, type: "sine", gain: 0.08, detune: -5 },
    ];

    voices.forEach(({ freq, type, gain, detune }) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      oscGain.gain.value = gain;
      osc.connect(oscGain);
      oscGain.connect(sharedFilter);
      osc.start();
    });

    audioCtxRef.current = ctx;
    gainRef.current = masterGain;
  }, []);

  const unlockAudio = useCallback(() => {
    startAmbientAudio();
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    audioUnlockedRef.current = true;
    setAudioUnlocked(true);
  }, [startAmbientAudio]);

  const setAudioMuted = useCallback(
    (muted: boolean) => {
      isMutedRef.current = muted;
      setIsMuted(muted);
      if (!muted) {
        unlockAudio();
      }
    },
    [unlockAudio]
  );

  const finishBoot = useCallback(() => {
    setPhase("READY");
  }, []);

  const rebootOS = useCallback(() => {
    if (!isMutedRef.current) {
      unlockAudio();
    }
    setDrawerOpen(false);
    setPhase("BOOTING");
  }, [unlockAudio]);

  const toggleMute = useCallback(() => {
    // If audio hasn't been unlocked by a browser gesture yet, clicking activates it
    if (!isMutedRef.current && !audioUnlockedRef.current) {
      unlockAudio();
      return;
    }
    const nextMuted = !isMutedRef.current;
    setAudioMuted(nextMuted);
  }, [setAudioMuted, unlockAudio]);

  // Keep ambient audio gain synced with boot phase, mute state, and browser unlock
  useEffect(() => {
    const ctx = audioCtxRef.current;
    const gain = gainRef.current;
    if (!ctx || !gain) return;

    const shouldPlay = phase === "READY" && !isMuted && audioUnlocked;
    if (shouldPlay && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    const target = shouldPlay ? TARGET_AMBIENT_GAIN : 0;
    gain.gain.setTargetAtTime(target, ctx.currentTime, shouldPlay ? 0.35 : 0.12);
  }, [phase, isMuted, audioUnlocked]);

  // Unlock website ambient audio on the first user interaction once the site is ready
  useEffect(() => {
    if (phase !== "READY" || isMuted || audioUnlocked) return;

    const handleFirstGesture = (e: Event) => {
      if (
        e.target instanceof Element &&
        e.target.closest("[data-audio-toggle]")
      ) {
        return;
      }
      unlockAudio();
    };

    window.addEventListener("pointerdown", handleFirstGesture, {
      capture: true,
    });
    window.addEventListener("keydown", handleFirstGesture, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener("keydown", handleFirstGesture, {
        capture: true,
      });
    };
  }, [phase, isMuted, audioUnlocked, unlockAudio]);

  // Attempt to unlock AudioContext immediately if browser autoplay policy permits
  useEffect(() => {
    if (isMutedRef.current) return;
    startAmbientAudio();
    const ctx = audioCtxRef.current;
    if (ctx) {
      if (ctx.state === "running") {
        audioUnlockedRef.current = true;
        setAudioUnlocked(true);
      } else {
        ctx.resume()
          .then(() => {
            if (ctx.state === "running") {
              audioUnlockedRef.current = true;
              setAudioUnlocked(true);
            }
          })
          .catch(() => {});
      }
    }
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [startAmbientAudio]);

  return (
    <OSContext.Provider
      value={{
        phase,
        finishBoot,
        rebootOS,
        isMuted,
        audioUnlocked,
        toggleMute,
        setAudioMuted,
        unlockAudio,
        isDarkTheme,
        drawerOpen,
        setDrawerOpen,
        activeScene,
        changeScene,
        glitchActive,
        fpsOverlayOpen,
        toggleFpsOverlay,
        toggleThemeWithReveal,
      }}
    >
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) {
    throw new Error("useOS must be used within OSProvider");
  }
  return ctx;
}
