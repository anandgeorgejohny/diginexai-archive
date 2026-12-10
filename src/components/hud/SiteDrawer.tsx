"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOS } from "@/components/os/OSProvider";
import { X, RotateCcw } from "lucide-react";

const DRAWER_LINKS = [
  { href: "/", code: "00", label: "PORTAL // HOME", sub: "3D Core & Dossier Overview" },
  { href: "/vision", code: "A/1", label: "WHY NOW // VISION", sub: "The Last Fragmented Generation" },
  { href: "/ecosystem", code: "B/2", label: "SIX PLATFORMS", sub: "OneStudio, Shield, Assist, Flow, Ethera, Synapse" },
  { href: "/archive", code: "09", label: "ARCHIVE_09 // MEMORIES", sub: "Passkey Gate & Local Biometric Camera" },
  { href: "/deploy", code: "C/3", label: "DEPLOY CORE", sub: "Schedule Demo & Enterprise Onboarding" },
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

  // Light-dismiss fallback for browsers without closedby="any"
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
      <div className="flex h-full flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#AD8AFF]">
                DIGINEXAI // SITE INDEX
              </p>
              <h1 id="drawer-title" className="font-sans text-lg font-bold tracking-tight">
                CHAPTER DIRECTORY
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation drawer"
              className="chamfer-sm border border-white/20 p-2 text-white/80 transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Full site directory" className="flex flex-col gap-3">
            {DRAWER_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`chamfer group flex items-start justify-between border p-4 transition-all ${
                    active
                      ? "border-[#AD8AFF] bg-[#AD8AFF]/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/35"
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#AD8AFF]">
                      SECTION {item.code}
                    </div>
                    <div className="mt-1 font-sans text-base font-semibold tracking-tight text-white">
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

        <div className="border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={rebootOS}
            className="chamfer-sm flex w-full items-center justify-center gap-2 border border-white/20 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-[#FF9900] hover:text-[#FF9900]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            REBOOT DIGINEX OS
          </button>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            PASSKEY HINT FOR ARCHIVE_09: MEMORY
          </p>
        </div>
      </div>
    </dialog>
  );
}
