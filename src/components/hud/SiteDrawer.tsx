"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/os/OSProvider";
import { X, RotateCcw } from "lucide-react";

const DRAWER_LINKS = [
  { href: "/", code: "00", label: "HOME", sub: "Applied AI for growth, operations, and trust" },
  { href: "/growth", code: "01", label: "GROWTH ENGINE", sub: "AI-Powered Digital Marketing & Growth" },
  { href: "/engineering", code: "02", label: "AI & SOFTWARE ENGINEERING", sub: "Custom Products, Portals & Workflow Automation" },
  { href: "/esg-regtech", code: "03", label: "ESG & REGTECH INTELLIGENCE", sub: "Traceable Sustainability & Risk Workflows" },
  { href: "/operating-model", code: "04", label: "OPERATING MODEL", sub: "OneStudio, Shield, Assist, Flow, Ethera, Synapse" },
  { href: "/case-studies", code: "05", label: "CASE STUDIES", sub: "Evidence and illustrative engagement patterns" },
  { href: "/industries", code: "06", label: "INDUSTRY PLAYBOOKS", sub: "Commerce, Hospitality, Real Estate, B2B" },
  { href: "/archive", code: "07", label: "ARCHIVE INTELLIGENCE", sub: "Research hub, dossiers & role-aware briefs" },
  { href: "/about", code: "08", label: "ABOUT & TRUST", sub: "How we work, governance & security" },
  { href: "/assessment", code: "09", label: "STRATEGIC ASSESSMENT", sub: "Map your bottleneck to a starting point" },
];

export function SiteDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const { drawerOpen, setDrawerOpen, rebootOS } = useOS();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        setDrawerOpen(false);
      }
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [setDrawerOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="drawer-title"
      onClose={() => setDrawerOpen(false)}
      className="m-0 ml-auto h-full max-h-none w-full max-w-md border-l border-white/15 bg-[#0C0C0C] p-0 text-white shadow-2xl"
    >
      <div className="flex h-full flex-col justify-between overflow-y-auto p-6 sm:p-8">
        <div>
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#AD8AFF]">
                DIGINEXAI // DIRECTORY
              </p>
              <h1 id="drawer-title" className="font-sans text-lg font-bold tracking-tight">
                NAVIGATION & ENGINES
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="chamfer-sm border border-white/20 p-2 text-white/80 transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Full site directory" className="flex flex-col gap-2.5">
            {DRAWER_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`chamfer group flex items-start justify-between border p-3.5 transition-all ${
                    active
                      ? "border-[#AD8AFF] bg-[#AD8AFF]/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/35"
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#AD8AFF]">
                      {item.code}
                    </div>
                    <div className="mt-0.5 font-sans text-sm font-semibold tracking-tight text-white">
                      {item.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-white/55">
                      {item.sub}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#AD8AFF]">
                    ↗
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
            <Link href="/trust" onClick={() => setDrawerOpen(false)} className="hover:text-[#AD8AFF]">
              Trust & Security
            </Link>
            <Link href="/privacy" onClick={() => setDrawerOpen(false)} className="hover:text-[#AD8AFF]">
              Privacy
            </Link>
            <Link href="/terms" onClick={() => setDrawerOpen(false)} className="hover:text-[#AD8AFF]">
              Terms
            </Link>
            <Link href="/accessibility" onClick={() => setDrawerOpen(false)} className="hover:text-[#AD8AFF]">
              Accessibility
            </Link>
          </div>
          <button
            type="button"
            onClick={rebootOS}
            className="chamfer-sm flex w-full items-center justify-center gap-2 border border-white/20 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-[#D4A047] hover:text-[#D4A047]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            REPLAY INTRO VIDEO
          </button>
        </div>
      </div>
    </dialog>
  );
}
