"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DIGINEX_PLATFORMS, VISION_QUESTIONS } from "@/lib/diginex-data";
import { TextScramble } from "@/components/fx/TextScramble";
import { CornerBrackets } from "@/components/hud/CornerBrackets";
import { assetPath } from "@/lib/asset-path";

export default function VisionPage() {
  const [showInvite, setShowInvite] = useState(true);
  const [activeCard, setActiveCard] = useState(0);

  return (
    <div className="relative overflow-hidden">
      {/* Contextual Floating Notification Overlay (from /why-now) */}
      {showInvite && (
        <aside
          aria-label="Onboarding session notification"
          className="chamfer fixed right-4 top-20 z-30 w-[calc(100%-2rem)] max-w-xs bg-white p-4 text-[#343849] shadow-2xl sm:right-8"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#AD8AFF]">
            INCOMING TRANSMISSION
          </div>
          <div className="mt-1 font-sans text-sm font-bold uppercase tracking-tight">
            MEETING WITH US
          </div>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">
            AGENDA: SYNAPSE ONBOARDING SESSION.
          </p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] font-semibold">
            PASSCODE: MEMORY
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowInvite(false)}
              className="chamfer-sm flex-1 border border-[#343849]/25 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] hover:bg-[#343849]/5"
            >
              DECLINE
            </button>
            <Link
              href="/archive"
              className="chamfer-sm flex-1 bg-[#AD8AFF] py-1.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
            >
              JOIN
            </Link>
          </div>
        </aside>
      )}

      {/* Section 1: Hero Thesis */}
      <section className="mx-auto max-w-[1680px] px-4 pb-20 pt-14 sm:px-8 sm:pt-20">
        <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
          <span>
            <span className="mr-2 text-[#AD8AFF]">§</span>
            SECTION A/1 // WHY NOW
          </span>
          <span>LOG 567 G _</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-sans text-[clamp(2.8rem,8vw,7.5rem)] font-normal leading-[0.92] tracking-[-0.04em]">
              <TextScramble text="THE LAST" triggerOnView={false} />
              <br />
              <span className="text-[#AD8AFF]">
                <TextScramble text="FRAGMENTED" triggerOnView={false} />
              </span>
              <br />
              <TextScramble text="GENERATION" triggerOnView={false} />
            </h1>
            <p className="mt-8 max-w-xl font-mono text-xs leading-relaxed text-white/70 sm:text-sm">
              The tools you use today were built for yesterday—siloed dashboards,
              disconnected security alerts, brittle workflows. DiginexAI fuses
              creation, defense, compliance, automation, reasoning, and spatial
              sensing into a single operating mind.
            </p>
          </div>

          {/* Skyline Visual inside Concentric Reticle */}
          <div className="relative flex h-72 items-center justify-center lg:col-span-4">
            <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#0C0C0C] shadow-[0_0_40px_rgba(173,138,255,0.2)]">
              <img
                src={assetPath("/media/skyline-planning.png")}
                alt="Global career planning by the skyline"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-3 rounded-full border border-[#AD8AFF]/60" />
              <span className="absolute bottom-3 bg-black/80 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-[#AD8AFF]">
                DIGINEX // HORIZON
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: From Impossible to Inevitable (6 Interactive Domain Cards) */}
      <section className="border-t border-white/10 bg-[#0C0C0C] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1680px]">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
                <TextScramble text="FROM IMPOSSIBLE TO INEVITABLE" />
              </div>
              <h2 className="mt-2 font-sans text-3xl font-medium tracking-tight sm:text-5xl">
                Six Domains. One Architecture.
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              SELECT NODE TO INSPECT
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DIGINEX_PLATFORMS.map((p, idx) => {
              const selected = activeCard === idx;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  className={`relative border p-6 text-left transition-all ${
                    selected
                      ? "border-[#AD8AFF] bg-white/[0.06]"
                      : "border-white/15 bg-white/[0.02] hover:border-white/40"
                  }`}
                >
                  <CornerBrackets />
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                    <span>{p.idx} / 06</span>
                    <span style={{ color: p.accent }}>{p.code}</span>
                  </div>
                  <div className="mt-4 font-sans text-2xl font-semibold">
                    {p.fullName}
                  </div>
                  <div
                    className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: p.accent }}
                  >
                    {p.tag}
                  </div>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-white/70">
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Manifesto Quote */}
      <section className="relative overflow-hidden border-t border-white/10 px-4 py-24 sm:px-8">
        <img
          src={assetPath("/media/skyline-planning.png")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-[1680px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
            WHAT YOU&apos;RE BUILDING IS JUST THE BEGINNING
          </p>
          <blockquote className="mt-6 max-w-4xl font-sans text-3xl font-normal leading-[1.12] tracking-tight sm:text-5xl">
            &ldquo;When six specialized intelligences share one memory graph,
            software stops waiting for commands and starts anticipating the
            decade ahead.&rdquo;
          </blockquote>
          <div className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
            — DIGINEXAI ARCHITECTURE MANIFESTO // 2026
          </div>
        </div>
      </section>

      {/* Section 4: 8 Numbered Philosophical Questions (4x2 Grid) */}
      <section className="border-t border-white/10 bg-[#0C0C0C] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-[1680px]">
          <div className="mb-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
            <span>LOG 567 G _ // INQUIRY MATRIX</span>
            <span>8 QUESTIONS</span>
          </div>

          <div className="grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_QUESTIONS.map((item) => (
              <div key={item.num} className="bg-[#0C0C0C] p-6">
                <div className="font-mono text-xs text-[#AD8AFF]">
                  {item.num}
                </div>
                <div className="mt-4 font-sans text-lg font-medium leading-snug tracking-tight">
                  {item.q}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              NEXT CHAPTER: SECTION B/2 — SIX PLATFORMS DOSSIER
            </span>
            <Link
              href="/ecosystem"
              className="chamfer bg-[#AD8AFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black transition-opacity hover:opacity-90"
            >
              EXPLORE ECOSYSTEM ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
