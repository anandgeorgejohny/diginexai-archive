"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ModuleId =
  | "OneStudio"
  | "Shield"
  | "Assist"
  | "Flow"
  | "Ethera"
  | "Synapse";

export interface AttractSnapshot {
  mode: "autonomous" | "manual";
  focusedModule: ModuleId;
  activeRoute: [ModuleId, ModuleId];
  pulseProgress: number;
  latencyMs: number;
  syncRatio: number;
}

interface UseAttractDirectorOptions {
  modules: ModuleId[];
  idleDelayMs?: number;
  pulseIntervalMs?: number;
}

export function useAttractDirector({
  modules,
  idleDelayMs = 6500,
  pulseIntervalMs = 4200,
}: UseAttractDirectorOptions) {
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastInputRef = useRef<number>(0);
  const manualModuleRef = useRef<ModuleId | null>(null);
  const routeIndexRef = useRef<number>(0);

  const [snapshot, setSnapshot] = useState<AttractSnapshot>(() => ({
    mode: "autonomous",
    focusedModule: modules[0],
    activeRoute: [modules[0], modules[1 % modules.length]],
    pulseProgress: 0,
    latencyMs: 14,
    syncRatio: 99.4,
  }));

  const selectModule = useCallback((mod: ModuleId | null) => {
    manualModuleRef.current = mod;
    if (mod !== null) {
      lastInputRef.current = performance.now();
    }
    setSnapshot((prev) => {
      if (mod === null) {
        return { ...prev, mode: "autonomous" };
      }
      const nextIdx = (modules.indexOf(mod) + 1) % modules.length;
      return {
        ...prev,
        mode: "manual",
        focusedModule: mod,
        activeRoute: [mod, modules[nextIdx]],
      };
    });
  }, [modules]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      lastInputRef.current = performance.now();
    };

    const onPointerDown = () => {
      lastInputRef.current = performance.now();
    };

    const onWheel = () => {
      lastInputRef.current = performance.now();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });

    let raf = 0;
    let lastCycleSwap = performance.now();
    let lastUiUpdate = 0;

    const tick = (now: number) => {
      const isIdle = now - lastInputRef.current > idleDelayMs;

      if (isIdle) {
        if (manualModuleRef.current !== null) {
          manualModuleRef.current = null;
        }
        // Smooth autonomous drift when idle
        pointerRef.current.x +=
          (Math.sin(now * 0.00045) * 0.45 - pointerRef.current.x) * 0.03;
        pointerRef.current.y +=
          (Math.cos(now * 0.00035) * 0.3 - pointerRef.current.y) * 0.03;
      }

      const elapsedSinceSwap = now - lastCycleSwap;
      if (elapsedSinceSwap >= pulseIntervalMs) {
        lastCycleSwap = now;
        routeIndexRef.current = (routeIndexRef.current + 1) % modules.length;
      }

      const pulseProgress = Math.min(1, (now - lastCycleSwap) / pulseIntervalMs);

      // Throttle React state updates to ~20fps for smooth telemetry without churn
      if (now - lastUiUpdate > 50) {
        lastUiUpdate = now;
        const fromIdx = routeIndexRef.current;
        const toIdx = (fromIdx + 1) % modules.length;
        const manualMod = manualModuleRef.current;

        setSnapshot({
          mode: manualMod ? "manual" : isIdle ? "autonomous" : "manual",
          focusedModule: manualMod ?? modules[fromIdx],
          activeRoute: manualMod
            ? [manualMod, modules[(modules.indexOf(manualMod) + 1) % modules.length]]
            : [modules[fromIdx], modules[toIdx]],
          pulseProgress,
          latencyMs: Math.round(12 + Math.sin(now * 0.002) * 2.5 + (manualMod ? 0 : 1)),
          syncRatio: Number((99.4 + Math.cos(now * 0.0015) * 0.4).toFixed(1)),
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, [modules, idleDelayMs, pulseIntervalMs]);

  return { snapshot, pointerRef, selectModule };
}
