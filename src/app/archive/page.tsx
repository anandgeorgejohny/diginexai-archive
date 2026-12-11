"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ARCHIVE_CATEGORIES,
  RESEARCH_ARTICLES,
} from "@/lib/diginex-data";

export default function ArchiveHubPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESEARCH_ARTICLES.filter((art) => {
      const catMatch =
        selectedCategory === "All" || art.category === selectedCategory;
      const textMatch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, search]);

  return (
    <div className="mx-auto max-w-[1680px] space-y-12 px-4 pb-24 pt-12 sm:px-8">
      {/* Header */}
      <section className="max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          RESEARCH & AUTHORITY HUB
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Archive Intelligence
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-80 sm:text-lg">
          Practical research for teams building smarter, safer, and more
          measurable systems across growth, engineering, and ESG intelligence.
        </p>
      </section>

      {/* Search & Category FilterBar */}
      <section className="glass-panel space-y-5 rounded-2xl border border-current/15 p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <label htmlFor="archive-search" className="sr-only">
              Search research dossiers
            </label>
            <input
              id="archive-search"
              name="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dossiers by topic, workflow, or keyword..."
              className="w-full max-w-md border border-current/25 bg-[var(--c-surface-bg)] px-4 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
            />
          </div>
          <div
            aria-live="polite"
            className="font-mono text-xs uppercase tracking-[0.16em] opacity-75"
          >
            Showing {filtered.length} of {RESEARCH_ARTICLES.length} dossiers
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...ARCHIVE_CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`chamfer-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition ${
                  active
                    ? "border-[#AD8AFF] bg-[#AD8AFF] font-semibold text-black"
                    : "border-current/20 opacity-75 hover:border-current/50 hover:opacity-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Dossier Grid */}
      {filtered.length === 0 ? (
        <div className="border border-current/15 p-10 text-center">
          <p className="text-sm opacity-75">
            No dossiers matched your filter. Try clearing your search or
            selecting &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => (
            <Link
              key={art.slug}
              href={`/archive/${art.slug}`}
              className="group flex flex-col justify-between border border-current/15 bg-[var(--c-surface-card)] p-6 transition hover:border-[#AD8AFF]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#AD8AFF]">
                  <span>{art.category}</span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className="mt-3 font-sans text-xl font-semibold tracking-tight group-hover:text-[#AD8AFF]">
                  {art.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed opacity-75">
                  {art.subtitle}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                <span>
                  {art.author} · {art.updatedAt}
                </span>
                <span className="group-hover:text-[#AD8AFF]">READ ↗</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
