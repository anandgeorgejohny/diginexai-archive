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
  toggleMute: () => void;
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

const DARK_ROUTES = ["/vision", "/ecosystem", "/deploy"];

export function OSProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<OSPhase>("BOOTING");
  const [isMuted, setIsMuted] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeScene, setActiveScene] = useState<SceneId>("CORE");
  const [glitchActive, setGlitchActive] = useState(false);
  const [fpsOverlayOpen, setFpsOverlayOpen] = useState(false);
  const [manualTheme, setManualTheme] = useState<"light" | "dark" | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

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

  const finishBoot = useCallback(() => {
    setPhase("READY");
  }, []);

  const rebootOS = useCallback(() => {
    setDrawerOpen(false);
    setPhase("BOOTING");
  }, []);

  const startAmbientAudio = useCallback(() => {
    if (audioCtxRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.04;
    masterGain.connect(ctx.destination);

    const freqs = [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const oscGain = ctx.createGain();
      osc.type = idx === 1 ? "triangle" : "sine";
      osc.frequency.value = f;
      filter.type = "lowpass";
      filter.frequency.value = 420;
      oscGain.gain.value = idx === 0 ? 0.5 : 0.25;
      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
    });

    audioCtxRef.current = ctx;
    gainRef.current = masterGain;
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        startAmbientAudio();
        if (audioCtxRef.current?.state === "suspended") {
          audioCtxRef.current.resume();
        }
        if (gainRef.current && audioCtxRef.current) {
          gainRef.current.gain.setTargetAtTime(
            0.04,
            audioCtxRef.current.currentTime,
            0.2
          );
        }
      } else if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.15
        );
      }
      return next;
    });
  }, [startAmbientAudio]);

  return (
    <OSContext.Provider
      value={{
        phase,
        finishBoot,
        rebootOS,
        isMuted,
        toggleMute,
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
