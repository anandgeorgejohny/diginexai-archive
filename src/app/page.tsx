"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CoreSceneCanvas } from "@/components/fx/CoreSceneCanvas";
import { LazyVideo } from "@/components/fx/LazyVideo";
import { CornerBrackets } from "@/components/hud/CornerBrackets";
import { MagneticWrap, TiltCard } from "@/components/fx/MagneticButton";
import { BottleneckRouter } from "@/components/commerce/BottleneckRouter";
import { CapabilityLayerMap } from "@/components/commerce/CapabilityLayerMap";
import {
  CASE_STUDIES,
  ENGINES,
  RESEARCH_ARTICLES,
  SYNERGY_FLOW,
} from "@/lib/diginex-data";
import { useOS, SceneId } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

const MARQUEE_ITEMS = [
  "DIGINEXAI",
  "GROWTH ENGINE",
  "BUILD ENGINE",
  "TRUST ENGINE",
  "OPERATING MODEL",
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const blobVideoRef = useRef<HTMLVideoElement>(null);
  const { activeScene, changeScene, isDarkTheme, phase } = useOS();

  // Play blob.mp4 in the background when the mouse moves, pause gently on idle
  useEffect(() => {
    const video = blobVideoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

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

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative overflow-hidden">
      {/* Mouse-reactive background blob.mp4 (deferred preload) */}
      <video
        ref={blobVideoRef}
        src={assetPath("/media/blob.mp4")}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[1] h-full w-full object-cover transition-opacity duration-500 ${
          isDarkTheme ? "opacity-25 mix-blend-screen" : "opacity-15 mix-blend-multiply"
        }`}
      />

      {/* Oversized Looping Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-b border-current/10 py-3 opacity-[0.05]"
      >
        <div className="marquee-loop font-sans text-[clamp(3rem,8vw,7.5rem)] font-bold leading-none tracking-[-0.05em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((word, i) => (
            <span key={i} className="mx-6 whitespace-nowrap">
              {word} <span className="text-[#AD8AFF]">//</span>
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: HERO */}
      <section className="mx-auto max-w-[1680px] px-4 pb-12 pt-6 sm:px-8 sm:pt-8">
        <div className="hero-stagger mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] opacity-75">
          <span>
            <span className="mr-2 text-[#AD8AFF]">◈</span>
            THREE EXECUTION ENGINES · ONE CONNECTED INTELLIGENCE LAYER
          </span>
          <span>DIGINEXAI // APPLIED AI ARCHITECTURE</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Semantic Commercial H1 & Summary */}
          <div className="hero-stagger flex flex-col justify-start gap-5 lg:col-span-6">
            <h1 className="hero-shine font-sans text-[clamp(2.5rem,5.2vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
              APPLIED AI FOR GROWTH, OPERATIONS, AND TRUST.
            </h1>

            <p className="max-w-xl font-sans text-base leading-relaxed opacity-85 sm:text-lg">
              DiginexAI builds the systems businesses need to grow demand,
              automate complex operations, and manage risk with confidence.
            </p>

            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#AD8AFF]">
              Three execution engines. One connected intelligence layer.
            </p>
          </div>

          {/* Right: Dissolving-edge Hero Video + CTAs + Trust Line */}
          <div className="hero-stagger flex flex-col gap-5 lg:col-span-6">
            <div
              className="relative h-[260px] w-full overflow-hidden sm:h-[340px]"
              style={{
                maskImage:
                  "radial-gradient(ellipse 84% 80% at 50% 50%, black 52%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 80% at 50% 50%, black 52%, transparent 100%)",
              }}
            >
              {phase === "READY" && (
                <video
                  src={assetPath("/videos/gemini_generated_video_fbc0570e.mp4")}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onCanPlay={(e) => e.currentTarget.play().catch(() => {})}
                  onEnded={(e) => {
                    e.currentTarget.currentTime = 0;
                    e.currentTarget.play().catch(() => {});
                  }}
                  aria-label="DiginexAI hero showcase video"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticWrap>
                <Link
                  href="#engines"
                  className="chamfer inline-flex items-center gap-3 bg-[var(--c-surface-ink)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-surface-bg)] transition-colors hover:bg-[#AD8AFF] hover:text-black"
                >
                  <span>Explore our capabilities</span>
                  <span>↓</span>
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  href="/assessment"
                  className="chamfer inline-flex items-center gap-3 border border-current/30 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:border-[#D4A047] hover:text-[#D4A047]"
                >
                  <span>Start a strategic assessment</span>
                  <span>↗</span>
                </Link>
              </MagneticWrap>
            </div>

            <div className="border-t border-current/15 pt-3.5 font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">
              Human-led strategy · AI-amplified execution · measurable outcomes ·
              governed automation
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE THREE ENGINES (with 3D Model on Right Side) */}
      <section
        id="engines"
        className="mx-auto max-w-[1680px] border-t border-current/10 px-4 py-20 sm:px-8"
      >
        <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
              COMMERCIAL ARCHITECTURE
            </div>
            <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
              THREE ENGINES. ONE OPERATING ADVANTAGE.
            </h2>
            <p className="mt-4 text-base leading-relaxed opacity-80">
              DiginexAI connects brand growth, product engineering, and
              enterprise intelligence—so your customer experience, internal
              operations, and governance model do not operate in silos.
            </p>
          </div>

          <div className="glass-panel relative h-[320px] rounded-2xl border border-current/15 sm:h-[360px] lg:col-span-6">
            <CornerBrackets />
            <div className="pointer-events-none absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
              OPERATING_MODEL // {activeScene}
            </div>
            <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5">
              {(
                [
                  { id: "CORE", label: "CORE" },
                  { id: "REEVES", label: "GROWTH" },
                  { id: "VOSS", label: "TRUST" },
                ] as { id: SceneId; label: string }[]
              ).map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => changeScene(id)}
                  className={`chamfer-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                    activeScene === id
                      ? "bg-[#AD8AFF] font-semibold text-black"
                      : "border border-current/25 bg-[var(--c-surface-bg)]/70 opacity-75 hover:opacity-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
              INTERACTIVE 3D MODEL
            </div>
            {phase === "READY" && (
              <CoreSceneCanvas dark={isDarkTheme} sceneId={activeScene} />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENGINES.map((eng) => {
            const engineVideo =
              eng.slug === "growth"
                ? "/videos/ROBO_LAPTOP-WHITE_BG.mp4"
                : eng.slug === "engineering"
                  ? "/videos/ROBO_LOOKINGSIDES-WHITE_BG.mp4"
                  : "/videos/ROBO_BALL-WHITE_BG.mp4";
            return (
              <TiltCard key={eng.slug}>
                <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1A1C26]/15 bg-white p-6 text-[#1A1C26] shadow-sm sm:p-8">
                  <div>
                    <div className="mb-5 overflow-hidden rounded-xl bg-white">
                      <LazyVideo
                        src={assetPath(engineVideo)}
                        aria-label={`${eng.label} visual`}
                        className="h-48 w-full bg-white object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                    <span
                      className="folder-tab flex items-center gap-1.5 bg-current/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: eng.accent }}
                    >
                      <img
                        src={assetPath("/media/folder-triangle.svg")}
                        alt=""
                        aria-hidden="true"
                        className="h-2.5 w-2.5 opacity-80"
                      />
                      {eng.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
                      {eng.audience[0]}
                    </span>
                  </div>

                  <h3 className="mt-5 font-sans text-2xl font-semibold tracking-tight">
                    {eng.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">
                    {eng.promise}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#1A1C26]/10 pt-4 text-sm text-[#1A1C26]/85">
                    {eng.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span style={{ color: eng.accent }}>•</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    href={eng.href}
                    className="chamfer inline-flex w-full items-center justify-between border border-[#1A1C26]/25 px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#1A1C26] transition hover:border-[#AD8AFF] hover:bg-[#AD8AFF] hover:text-black"
                  >
                    <span>{eng.ctaLabel}</span>
                    <span>↗</span>
                  </Link>
                </div>
              </article>
            </TiltCard>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE BOTTLENECK ROUTER */}
      <section className="mx-auto max-w-[1680px] border-t border-current/10 px-4 py-20 sm:px-8">
        <BottleneckRouter />
      </section>

      {/* SECTION 4: THE DIGINEXAI OPERATING MODEL */}
      <section className="mx-auto max-w-[1680px] border-t border-current/10 px-4 py-20 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4A047]">
              SHARED INTELLIGENCE LAYER
            </div>
            <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
              The DiginexAI Operating Model
            </h2>
            <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">
              The DiginexAI Operating Model is the shared intelligence layer
              behind our Growth, Build, and Trust engines. It is not one
              off-the-shelf product. It is the way we design connected systems
              that are useful, measurable, and governed.
            </p>
          </div>
          <Link
            href="/operating-model"
            className="chamfer shrink-0 border border-current/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
          >
            Explore Operating Model ↗
          </Link>
        </div>

        <CapabilityLayerMap />
      </section>

      {/* SECTION 5: CROSS-VERTICAL SYNERGY */}
      <section className="border-t border-current/10 bg-[#080808] px-4 py-20 text-white sm:px-8">
        <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
              CROSS-VERTICAL SYNERGY
            </div>
            <h2 className="mt-3 font-sans text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              GROW THE FRONT END.
              <br />
              AUTOMATE THE CORE.
              <br />
              <span className="text-[#D4A047]">GOVERN THE OUTCOME.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
              A business does not experience growth, operations, and compliance
              as separate problems. DiginexAI connects the systems that attract
              demand, deliver work, and protect trust—so every improvement
              compounds instead of creating another disconnected tool.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/15">
              <LazyVideo
                src={assetPath("/videos/WorkFlow_LANDSCAPE 4sec.mp4")}
                aria-label="DiginexAI connected workflow animation"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ol className="space-y-3">
              {SYNERGY_FLOW.map((step, i) => (
                <li
                  key={step}
                  className="flex items-center justify-between border border-white/15 bg-white/[0.03] px-5 py-3.5"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#AD8AFF]">
                      0{i + 1}
                    </span>
                    <span className="font-sans text-base font-medium">
                      {step}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#D4A047]">
                    {i < SYNERGY_FLOW.length - 1 ? "↓" : "◈"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 6: EVIDENCE & ARCHIVE INTELLIGENCE PREVIEW */}
      <section className="mx-auto max-w-[1680px] border-t border-current/10 px-4 py-20 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Proof / Case Studies */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
                  EVIDENCE & PATTERNS
                </div>
                <h2 className="mt-1 font-sans text-2xl font-semibold">
                  Case Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="font-mono text-xs uppercase tracking-[0.16em] underline hover:text-[#AD8AFF]"
              >
                View all ↗
              </Link>
            </div>
            <div className="space-y-4">
              {CASE_STUDIES.map((cs) => (
                <div
                  key={cs.slug}
                  className="border border-current/15 bg-[var(--c-surface-card)] p-5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#AD8AFF]">{cs.engine}</span>
                    <span className="border border-[#D4A047]/40 px-2 py-0.5 text-[#D4A047]">
                      {cs.publishStatus}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-lg font-semibold">
                    {cs.title}
                  </h3>
                  <p className="mt-1.5 text-sm opacity-75">{cs.outcome}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Archive Intelligence Articles */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
                  ARCHIVE INTELLIGENCE
                </div>
                <h2 className="mt-1 font-sans text-2xl font-semibold">
                  Latest Research Dossiers
                </h2>
              </div>
              <Link
                href="/archive"
                className="font-mono text-xs uppercase tracking-[0.16em] underline hover:text-[#AD8AFF]"
              >
                Open Archive ↗
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RESEARCH_ARTICLES.slice(0, 4).map((art) => (
                <Link
                  key={art.slug}
                  href={`/archive/${art.slug}`}
                  className="group flex flex-col justify-between border border-current/15 bg-[var(--c-surface-card)] p-5 transition hover:border-[#AD8AFF]"
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AD8AFF]">
                      {art.category} · {art.readTime}
                    </div>
                    <h3 className="mt-2 font-sans text-base font-semibold group-hover:text-[#AD8AFF]">
                      {art.title}
                    </h3>
                  </div>
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] opacity-60 group-hover:opacity-100">
                    Read dossier ↗
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CONVERSION + 8s GLOWING LOGO LOOP (BGREF matched) */}
      <section className="mx-auto max-w-[1680px] border-t border-current/10 px-4 py-20 sm:px-8">
        <div
          className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-current/15 bg-cover bg-center p-8 text-[#1A1C26] sm:p-12 lg:grid-cols-12"
          style={{
            backgroundImage: `url(${assetPath("/media/BGREF.png")})`,
          }}
        >
          <CornerBrackets />
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5B3FD9]">
              READY TO MAP YOUR OPERATING SYSTEM
            </div>
            <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with one business bottleneck.
            </h2>
            <p className="mt-2 max-w-xl text-sm opacity-80 sm:text-base">
              Bring us the growth, workflow, product, or governance challenge
              that matters most. We will help you define a practical next move.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/assessment"
                className="chamfer bg-[#1A1C26] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#AD8AFF] hover:text-black"
              >
                Start a Strategic Assessment ↗
              </Link>
              <Link
                href="/contact"
                className="chamfer border border-[#1A1C26]/30 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition hover:border-[#1A1C26]"
              >
                Direct Contact
              </Link>
            </div>
          </div>

          <div
            className="relative h-56 overflow-hidden sm:h-64 lg:col-span-5"
            style={{
              maskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, black 55%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 82% at 50% 50%, black 55%, transparent 100%)",
            }}
          >
            <LazyVideo
              src={assetPath("/videos/logo-glow-loop.mp4")}
              aria-label="DiginexAI glowing logo loop"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
