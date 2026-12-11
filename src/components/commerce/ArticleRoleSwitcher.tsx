"use client";

import React, { useState } from "react";
import { ResearchArticle } from "@/lib/diginex-data";

const ROLES: (keyof ResearchArticle["roleNotes"])[] = [
  "General",
  "CEO",
  "CMO",
  "CTO",
  "CSO / CFO",
];

export function ArticleRoleSwitcher({
  roleNotes,
}: {
  roleNotes: ResearchArticle["roleNotes"];
}) {
  const [role, setRole] = useState<keyof ResearchArticle["roleNotes"]>("General");

  return (
    <div className="glass-panel rounded-2xl border border-[#AD8AFF]/40 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
          WHAT THIS MEANS BY ROLE
        </div>
        <div role="tablist" aria-label="Select executive role" className="flex flex-wrap gap-1.5">
          {ROLES.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={role === r}
              onClick={() => setRole(r)}
              className={`chamfer-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition ${
                role === r
                  ? "border-[#AD8AFF] bg-[#AD8AFF] font-semibold text-black"
                  : "border-current/20 opacity-75 hover:opacity-100"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <p role="tabpanel" className="mt-4 text-sm leading-relaxed">
        {roleNotes[role]}
      </p>
    </div>
  );
}
