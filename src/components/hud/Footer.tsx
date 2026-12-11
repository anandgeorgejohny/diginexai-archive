"use client";

import React from "react";
import Link from "next/link";
import { useOS } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

const FOOTER_COLUMNS = [
  {
    title: "Growth Engine",
    links: [
      { label: "AI-Powered Marketing", href: "/growth" },
      { label: "Search, AEO & GEO", href: "/growth#search-visibility" },
      { label: "Conversion & Attribution", href: "/growth#workflow" },
    ],
  },
  {
    title: "Engineering",
    links: [
      { label: "AI & Software Products", href: "/engineering" },
      { label: "Workflow Automation", href: "/engineering#builder" },
      { label: "Operating Model", href: "/operating-model" },
    ],
  },
  {
    title: "ESG & RegTech",
    links: [
      { label: "ESG Intelligence", href: "/esg-regtech" },
      { label: "Data & Audit Journey", href: "/esg-regtech#data-journey" },
      { label: "Trust & Governance", href: "/trust" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Archive Intelligence", href: "/archive" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Industry Playbooks", href: "/industries" },
    ],
  },
  {
    title: "Company & Trust",
    links: [
      { label: "About DiginexAI", href: "/about" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
  {
    title: "Contact / Booking",
    links: [
      { label: "Start Strategic Assessment", href: "/assessment" },
      { label: "Book Working Session", href: "/deploy" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function Footer() {
  const { isDarkTheme } = useOS();

  return (
    <footer className="relative z-20 border-t border-current/15 bg-[var(--c-surface-bg)] px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-[1680px]">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-current/10 pb-8 md:flex-row md:items-end">
          <div>
            <img
              src={assetPath(
                isDarkTheme
                  ? "/media/DiginexAI_Brand_Assets/06_primary_logo_white.png"
                  : "/media/DiginexAI_Brand_Assets/05_primary_logo_graphite.png"
              )}
              alt="DiginexAI"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-3 max-w-2xl font-sans text-sm opacity-80">
              DiginexAI helps organisations grow the front end, automate the
              operational core, and govern critical decisions through connected
              AI-powered systems.
            </p>
          </div>
          <Link
            href="/assessment"
            className="chamfer inline-flex shrink-0 items-center gap-2 bg-[#AD8AFF] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition hover:opacity-90"
          >
            <span>Start a Strategic Assessment</span>
            <span>↗</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#AD8AFF]">
                {col.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm opacity-75 transition hover:text-[#AD8AFF] hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-current/10 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] opacity-60 sm:flex-row sm:items-center">
          <span>© 2026 DIGINEXAI. ALL RIGHTS RESERVED.</span>
          <span>HUMAN-LED STRATEGY · AI-AMPLIFIED EXECUTION · GOVERNED AUTOMATION</span>
        </div>
      </div>
    </footer>
  );
}
