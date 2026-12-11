import React from "react";

export function BeforeAfterWorkflow({
  title,
  statusLabel = "Illustrative workflow",
  before,
  intervention,
  after,
  measure,
}: {
  title: string;
  statusLabel?: string;
  before: string[];
  intervention: string;
  after: string[];
  measure: string;
}) {
  return (
    <div className="glass-panel rounded-2xl border border-current/15 p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-4">
        <h3 className="font-sans text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h3>
        <span className="chamfer-sm border border-[#D4A047]/40 bg-[#D4A047]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A047]">
          {statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="border border-current/15 bg-[var(--c-surface-card)] p-5 lg:col-span-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF6B6B]">
            BEFORE
          </div>
          <ul className="mt-3 space-y-2.5 text-sm opacity-85">
            {before.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#FF6B6B]">×</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between border border-[#AD8AFF]/40 bg-[#AD8AFF]/10 p-5 lg:col-span-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#AD8AFF]">
              DIGINEXAI INTERVENTION
            </div>
            <p className="mt-3 text-sm leading-relaxed">{intervention}</p>
          </div>
          <div className="mt-4 border-t border-current/10 pt-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-65">
              PRIMARY MEASURE
            </div>
            <div className="mt-1 font-sans text-sm font-semibold">{measure}</div>
          </div>
        </div>

        <div className="border border-[#36D399]/40 bg-[#36D399]/10 p-5 lg:col-span-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#36D399]">
            AFTER
          </div>
          <ul className="mt-3 space-y-2.5 text-sm opacity-90">
            {after.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#36D399]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
