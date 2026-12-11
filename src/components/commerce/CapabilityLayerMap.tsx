"use client";

import React, { useState } from "react";
import { OPERATING_MODEL_LAYERS } from "@/lib/diginex-data";
import { CornerBrackets } from "@/components/hud/CornerBrackets";

export function CapabilityLayerMap() {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    OPERATING_MODEL_LAYERS[0].slug
  );
  const current =
    OPERATING_MODEL_LAYERS.find((l) => l.slug === selectedSlug) ??
    OPERATING_MODEL_LAYERS[0];

  return (
    <div className="space-y-6">
      {/* Accessible Tab Buttons */}
      <div
        role="tablist"
        aria-label="DiginexAI Operating Model capability layers"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {OPERATING_MODEL_LAYERS.map((layer) => {
          const active = layer.slug === current.slug;
          return (
            <button
              key={layer.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSlug(layer.slug)}
              className={`chamfer-sm min-h-[56px] border px-3.5 py-2.5 text-left transition-all ${
                active
                  ? "border-[#AD8AFF] bg-[#AD8AFF]/15"
                  : "border-current/15 bg-[var(--c-surface-card)] opacity-75 hover:border-current/40 hover:opacity-100"
              }`}
            >
              <div
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: layer.accent }}
              >
                LAYER
              </div>
              <div className="mt-0.5 font-sans text-sm font-semibold">
                {layer.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Capability Layer Panel */}
      <div
        role="tabpanel"
        className="glass-panel relative rounded-2xl border border-current/15 p-6 sm:p-8"
      >
        <CornerBrackets />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div
              className="font-mono text-[11px] uppercase tracking-[0.2em]"
              style={{ color: current.accent }}
            >
              CAPABILITY LAYER // {current.title.toUpperCase()}
            </div>
            <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight sm:text-3xl">
              {current.commercialMeaning}
            </h3>
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              {current.role}
            </p>
            <div className="mt-6 border-t border-current/10 pt-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A047]">
                GOVERNANCE GUARDRAIL
              </div>
              <p className="mt-1.5 text-sm opacity-85">{current.guardrail}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="border border-current/10 bg-[var(--c-surface-card)] p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-65">
                TYPICAL INPUTS
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {current.inputs.map((inp) => (
                  <li key={inp} className="flex items-start gap-2">
                    <span style={{ color: current.accent }}>→</span>
                    <span>{inp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-current/10 bg-[var(--c-surface-card)] p-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-65">
                TYPICAL OUTPUTS
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {current.outputs.map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <span style={{ color: current.accent }}>◈</span>
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-current/10 bg-[var(--c-surface-card)] p-4 sm:col-span-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-65">
                EXAMPLE APPLICATION
              </div>
              <p className="mt-2 text-sm opacity-90">{current.example}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
