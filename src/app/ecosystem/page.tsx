"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DIGINEX_PLATFORMS } from "@/lib/diginex-data";
import { TextScramble } from "@/components/fx/TextScramble";
import { CornerBrackets } from "@/components/hud/CornerBrackets";

export default function EcosystemPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DIGINEX_PLATFORMS[activeIdx];

  return (
    <div className="mx-auto max-w-[1680px] px-4 pb-20 pt-12 sm:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
        <span>
          <span className="mr-2 text-[#AD8AFF]">◈</span>
          SECTION B/2 // CHAPTER BROWSER
        </span>
        <span>{current.code}</span>
      </div>

      <h1 className="font-sans text-4xl font-normal tracking-tight sm:text-6xl">
        <TextScramble text="SIX PLATFORMS. ONE MIND." triggerOnView={false} />
      </h1>

      {/* Chapter Selector Tabs */}
      <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {DIGINEX_PLATFORMS.map((p, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`chamfer-sm border px-3 py-3 text-left font-mono transition-all ${
                active
                  ? "border-[#AD8AFF] bg-[#AD8AFF]/15 text-white"
                  : "border-white/15 bg-white/[0.02] text-white/60 hover:border-white/40 hover:text-white"
              }`}
            >
              <div className="text-[10px] tracking-[0.2em]" style={{ color: p.accent }}>
                {p.idx}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em]">
                {p.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Dossier */}
      <div className="relative mt-8 border border-white/15 bg-[#0C0C0C] p-6 sm:p-10">
        <CornerBrackets />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="font-mono text-[11px] uppercase tracking-[0.24em]"
              style={{ color: current.accent }}
            >
              CHAPTER {current.idx} // {current.tag}
            </div>
            <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
              {current.fullName}
            </h2>
            <p className="mt-2 font-sans text-xl text-white/80">
              {current.headline}
            </p>
            <p className="mt-5 max-w-xl font-mono text-xs leading-relaxed text-white/70 sm:text-sm">
              {current.description}
            </p>

            <div className="mt-8">
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                CORE CAPABILITIES
              </div>
              <ul className="space-y-2.5">
                {current.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-3 font-mono text-xs text-white/85"
                  >
                    <span style={{ color: current.accent }}>◈</span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-white/10 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                NODE TELEMETRY // LIVE
              </div>
              <div className="space-y-4">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between border-b border-white/10 pb-3 font-mono"
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/55">
                      {m.label}
                    </span>
                    <span
                      className="text-sm font-bold tracking-[0.14em]"
                      style={{ color: current.accent }}
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) =>
                      i === 0 ? DIGINEX_PLATFORMS.length - 1 : i - 1
                    )
                  }
                  className="chamfer-sm border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-white"
                >
                  ← PREV
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i + 1) % DIGINEX_PLATFORMS.length)
                  }
                  className="chamfer-sm border border-white/25 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-white"
                >
                  NEXT →
                </button>
              </div>
              <Link
                href="/archive"
                className="chamfer bg-[#AD8AFF] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-black hover:opacity-90"
              >
                OPEN ARCHIVE_09 ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
