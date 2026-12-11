"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BOTTLENECK_ROUTES, BottleneckRoute } from "@/lib/diginex-data";
import { CornerBrackets } from "@/components/hud/CornerBrackets";

export function BottleneckRouter({
  onSelectEngine,
}: {
  onSelectEngine?: (route: BottleneckRoute) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(BOTTLENECK_ROUTES[0].id);
  const current =
    BOTTLENECK_ROUTES.find((r) => r.id === selectedId) ?? BOTTLENECK_ROUTES[0];

  const handleSelect = (route: BottleneckRoute) => {
    setSelectedId(route.id);
    onSelectEngine?.(route);
  };

  return (
    <div className="glass-panel relative rounded-2xl border border-current/15 p-6 sm:p-8">
      <CornerBrackets />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: 6 Business Challenge Routes */}
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
            INTERACTIVE DIAGNOSTIC ROUTER
          </div>
          <h2 className="mt-2 font-sans text-2xl font-semibold tracking-tight sm:text-3xl">
            WHAT ARE YOU TRYING TO IMPROVE?
          </h2>
          <p className="mt-2 text-sm opacity-75">
            Select an operational challenge to see the recommended starting
            engine and initial engagement components.
          </p>

          <div
            role="radiogroup"
            aria-label="What are you trying to improve?"
            className="mt-6 grid grid-cols-1 gap-2.5"
          >
            {BOTTLENECK_ROUTES.map((route) => {
              const active = route.id === current.id;
              return (
                <button
                  key={route.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleSelect(route)}
                  className={`chamfer-sm flex min-h-[44px] items-center justify-between border px-4 py-3 text-left font-sans text-sm font-medium transition-all ${
                    active
                      ? "border-[#AD8AFF] bg-[#AD8AFF]/15 text-current"
                      : "border-current/15 bg-[var(--c-surface-card)] opacity-80 hover:border-current/40 hover:opacity-100"
                  }`}
                >
                  <span>{route.challenge}</span>
                  <span
                    className={`font-mono text-xs ${
                      active ? "text-[#AD8AFF]" : "opacity-40"
                    }`}
                  >
                    {active ? "◈ ACTIVE" : "→"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Recommended Starting Point Panel */}
        <div className="flex flex-col justify-between border border-current/15 bg-[#0C0C0C] p-6 text-white sm:p-8 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
              <span>RECOMMENDED DIGINEXAI ENGINE</span>
              <span>DIRECTIONAL STARTING POINT</span>
            </div>

            <h3 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {current.recommendedEngine}
            </h3>

            <div className="mt-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#AD8AFF]">
                LIKELY STARTING COMPONENTS
              </div>
              <ul className="mt-3 space-y-2.5">
                {current.startingComponents.map((comp) => (
                  <li
                    key={comp}
                    className="flex items-start gap-2.5 font-sans text-sm text-white/85"
                  >
                    <span className="mt-0.5 font-mono text-xs text-[#AD8AFF]">
                      •
                    </span>
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                EXPECTED FIRST OUTCOME
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-white/90">
                {current.expectedFirstOutcome}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={current.engineHref}
              className="chamfer inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
            >
              <span>View engagement model</span>
              <span>↗</span>
            </Link>
            <Link
              href={`/assessment?challenge=${encodeURIComponent(current.id)}`}
              className="chamfer inline-flex items-center gap-2 bg-[#D4A047] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#071827] transition hover:bg-[#D8A45B]"
            >
              <span>Start assessment</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
