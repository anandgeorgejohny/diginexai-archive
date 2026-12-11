"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CoreSceneCanvas } from "@/components/fx/CoreSceneCanvas";
import { CornerBrackets } from "@/components/hud/CornerBrackets";
import { TextScramble } from "@/components/fx/TextScramble";
import { MagneticWrap, TiltCard } from "@/components/fx/MagneticButton";
import { ModuleId, useAttractDirector } from "@/components/fx/useAttractDirector";
import { useOS, SceneId } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

const FOLDERS = [
  {
    tab: "ANALYSIS",
    code: "6 ACTIVE MODULES",
    title: "Six Platforms, One Mind",
    body: "Unified reasoning across OneStudio, Shield, Assist, Flow, Ethera, and Synapse.",
    href: "/ecosystem",
  },
  {
    tab: "LEARNING",
    code: "DETERMINISTIC FLOWS",
    title: "From Fragmented to Fused",
    body: "Why isolated enterprise tools fail—and how autonomous orchestration replaces them.",
    href: "/vision",
  },
  {
    tab: "MEMORIES",
    code: "LOCAL-FIRST",
    title: "Archive_09 Terminal",
    body: "Unlock the four-stage Diginex onboarding dossier and local biometric shader.",
    href: "/archive",
  },
];

const MARQUEE_ITEMS = [
  "DIGINEXAI",
  "ONESTUDIO",
  "SHIELD",
  "ASSIST",
  "FLOW",
  "ETHERA",
  "SYNAPSE",
];

const MODULE_SPOTLIGHTS: Record<ModuleId, string> = {
  OneStudio: "Unified workspace & visual product orchestration",
  Shield: "Real-time policy verification & runtime guardrails",
  Assist: "Context-aware operational copilot & triage",
  Flow: "Deterministic multi-step workflow execution",
  Ethera: "Adaptive memory & cross-session context fabric",
  Synapse: "High-speed model & service routing bus",
};

const MODULES = Object.keys(MODULE_SPOTLIGHTS) as ModuleId[];

function matchPromptToModule(query: string): ModuleId {
  const q = query.toLowerCase();
  if (q.includes("secur") || q.includes("guard") || q.includes("threat") || q.includes("policy")) {
    return "Shield";
  }
  if (q.includes("doc") || q.includes("support") || q.includes("ticket") || q.includes("comply")) {
    return "Assist";
  }
  if (q.includes("auto") || q.includes("work") || q.includes("pipeline") || q.includes("queue")) {
    return "Flow";
  }
  if (q.includes("memory") || q.includes("reason") || q.includes("knowledge") || q.includes("context")) {
    return "Ethera";
  }
  if (q.includes("sensor") || q.includes("camera") || q.includes("route") || q.includes("bus")) {
    return "Synapse";
  }
  return "OneStudio";
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const blobVideoRef = useRef<HTMLVideoElement>(null);
  const { activeScene, changeScene, isDarkTheme } = useOS();
  const [promptInput, setPromptInput] = useState("");

  // Play blob.mp4 in the background when the mouse moves, pause gently on idle
  useEffect(() => {
    const video = blobVideoRef.current;
    if (!video) return;

    let idleTimer: ReturnType<typeof setTimeout> | null = null;

    const onPointerMove = () => {
      if (video.paused) {
        video.play().catch(() => {});
      }
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        video.pause();
      }, 650);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, []);

  const { snapshot, pointerRef, selectModule } = useAttractDirector({
    modules: MODULES,
    idleDelayMs: 6500,
    pulseIntervalMs: 4200,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    selectModule(matchPromptToModule(promptInput));
  };

  return (
    <div ref={heroRef} className="relative overflow-hidden">
      {/* Mouse-reactive background blob.mp4 */}
      <video
        ref={blobVideoRef}
        src={assetPath("/media/blob.mp4")}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[1] h-full w-full object-cover transition-opacity duration-500 ${
          isDarkTheme ? "opacity-25 mix-blend-screen" : "opacity-20 mix-blend-multiply"
        }`}
      />

      {/* Oversized Looping Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-b border-current/10 py-3 opacity-[0.06]"
      >
        <div className="marquee-loop font-sans text-[clamp(3.5rem,9vw,8.5rem)] font-bold leading-none tracking-[-0.05em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((word, i) => (
            <span key={i} className="mx-6 whitespace-nowrap">
              {word} <span className="text-[#AD8AFF]">//</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Portal Viewport */}
      <section className="mx-auto max-w-[1680px] px-4 pb-16 pt-8 sm:px-8 sm:pt-12">
        <div className="hero-stagger mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.22em] opacity-75">
          <span>
            <span className="mr-2 text-[#AD8AFF]">◈</span>
            <TextScramble text="6 ACTIVE MODULES // DETERMINISTIC WORKFLOWS" triggerOnView={false} />
          </span>
          <span>
            MODE:{" "}
            <strong className="text-[#D4A047]">
              {snapshot.mode.toUpperCase()}
            </strong>{" "}
            · LATENCY: <strong>{snapshot.latencyMs}MS</strong> · SYNC:{" "}
            <strong>{snapshot.syncRatio}%</strong>
          </span>
        </div>

        {/* Oversized Hero Wordmark with Metallic Text Mask */}
        <h1 className="hero-stagger hero-shine font-sans text-[clamp(3.2rem,13vw,13.5rem)] font-normal leading-[0.88] tracking-[-0.05em]">
          DIGINEX
          <span className="relative inline-flex items-center text-[#AD8AFF]">
            A
            <span
              aria-hidden="true"
              className="ml-1 inline-flex h-[0.22em] w-[0.22em] items-center justify-center rounded-full border border-[#AD8AFF] text-[0.14em]"
            >
              ◈
            </span>
          </span>
          I
        </h1>

        {/* Floating Glassmorphic Command Pill right below headline */}
        <form
          onSubmit={handlePromptSubmit}
          className="hero-stagger glass-panel mt-5 flex max-w-2xl items-center gap-2 rounded-full p-1.5"
        >
          <input
            id="bottleneck-query"
            name="bottleneck"
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="Describe a bottleneck (e.g. automate document verification)..."
            aria-label="Route a business bottleneck to a DigiNexAI module"
            className="flex-1 bg-transparent px-4 py-1.5 font-mono text-xs placeholder:opacity-60 focus:outline-none"
          />
          <button
            type="submit"
            className="chamfer-sm rounded-full bg-[#D4A047] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#071827] transition hover:bg-[#D8A45B]"
          >
            Route ↗
          </button>
        </form>

        {/* Center 3D Monolith + Framed Dossier */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="hero-stagger glass-panel relative h-[380px] rounded-2xl sm:h-[450px] lg:col-span-7">
            <CornerBrackets />
            <div className="pointer-events-none absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
              {activeScene}_NODE · {snapshot.activeRoute[0]} → {snapshot.activeRoute[1]}
            </div>

            {/* Auto-Cycling Spotlight Pill */}
            <div className="pointer-events-none absolute left-4 right-4 top-10 z-10 flex justify-between gap-3">
              <div className="rounded-lg border border-current/15 bg-[var(--c-surface-bg)]/80 px-3 py-1.5 font-mono text-[11px] backdrop-blur-md">
                <span className="font-semibold text-[#D4A047]">
                  {snapshot.focusedModule}:
                </span>{" "}
                <span className="opacity-85">
                  {MODULE_SPOTLIGHTS[snapshot.focusedModule]}
                </span>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5">
              {(
                [
                  { id: "CORE", label: "CORE" },
                  { id: "REEVES", label: "US" },
                  { id: "VOSS", label: "ARCHITECT" },
                ] as { id: SceneId; label: string }[]
              ).map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => changeScene(id)}
                  className={`chamfer-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    activeScene === id
                      ? "bg-[#AD8AFF] text-black font-semibold"
                      : "border border-current/25 bg-[var(--c-surface-bg)]/70 opacity-75 hover:opacity-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
              CTRL+SHIFT+F // FPS
            </div>
            <CoreSceneCanvas
              dark={isDarkTheme}
              sceneId={activeScene}
              pointerRef={pointerRef}
              pulseProgress={snapshot.pulseProgress}
            />
          </div>

          {/* Right: Thesis & Chamfered CTAs */}
          <div className="hero-stagger flex flex-col justify-between gap-7 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
                FUSION-FIRST OPERATING MIND
              </p>
              <h2 className="mt-3 font-sans text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Intelligence,{" "}
                <span className="text-[#AD8AFF]">Fused.</span>
              </h2>
              <p className="mt-4 max-w-md font-mono text-xs leading-relaxed opacity-75 sm:text-sm">
                Six specialized AI platforms — OneStudio, Shield, Assist, Flow,
                Ethera, and Synapse — unified inside a single deterministic
                archive and operating system.
              </p>

              {/* Interactive Module Selector Chips */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {MODULES.map((mod) => {
                  const active = snapshot.focusedModule === mod;
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => selectModule(mod)}
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                        active
                          ? "border-[#D4A047] bg-[#D4A047]/15 text-[#D4A047] font-semibold"
                          : "border-current/20 opacity-65 hover:opacity-100"
                      }`}
                    >
                      {mod}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticWrap>
                <Link
                  href="/ecosystem"
                  className="chamfer inline-flex items-center gap-3 bg-[var(--c-surface-ink)] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--c-surface-bg)] transition-colors hover:bg-[#AD8AFF] hover:text-black"
                >
                  <span>ENTER ECOSYSTEM</span>
                  <span>↗</span>
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  href="/archive"
                  className="chamfer inline-flex items-center gap-3 border border-current/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
                >
                  <span>OPEN ARCHIVE_09</span>
                  <span className="text-[#AD8AFF]">◈</span>
                </Link>
              </MagneticWrap>
            </div>

            {/* Mini Telemetry Strip */}
            <div className="grid grid-cols-3 border-t border-current/15 pt-4 font-mono">
              <div>
                <div className="text-lg font-bold sm:text-2xl">100M+</div>
                <div className="text-[10px] uppercase tracking-[0.18em] opacity-60">
                  DECISIONS/MO
                </div>
              </div>
              <div>
                <div className="text-lg font-bold sm:text-2xl">50+</div>
                <div className="text-[10px] uppercase tracking-[0.18em] opacity-60">
                  COUNTRIES
                </div>
              </div>
              <div>
                <div className="text-lg font-bold sm:text-2xl">99.97%</div>
                <div className="text-[10px] uppercase tracking-[0.18em] opacity-60">
                  UPTIME SLA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Folder-Tabbed Dossier Cards (ANALYSIS / LEARNING / MEMORIES) */}
        <div className="hero-stagger glass-panel mt-12 grid grid-cols-1 gap-6 rounded-3xl p-5 sm:p-8 md:grid-cols-3">
          {FOLDERS.map((f) => (
            <TiltCard key={f.tab}>
              <Link
                href={f.href}
                className="group relative flex h-full flex-col justify-between rounded-xl border border-current/15 bg-[var(--c-surface-card)] p-6 backdrop-blur-md transition-colors hover:border-[#AD8AFF]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="folder-tab flex items-center gap-1.5 bg-current/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em]">
                      <img
                        src={assetPath("/media/folder-triangle.svg")}
                        alt=""
                        aria-hidden="true"
                        className="h-2.5 w-2.5 opacity-80"
                      />
                      {f.tab}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">
                      {f.code}
                    </span>
                  </div>
                  <h3 className="font-sans text-xl font-semibold tracking-tight group-hover:text-[#AD8AFF]">
                    {f.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed opacity-70">
                    {f.body}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span>ACCESS CHAPTER</span>
                  <span className="transition-transform group-hover:translate-x-1 group-hover:text-[#AD8AFF]">
                    ↗
                  </span>
                </div>
              </Link>
            </TiltCard>
          ))}
        </div>
      </section>
    </div>
  );
}
