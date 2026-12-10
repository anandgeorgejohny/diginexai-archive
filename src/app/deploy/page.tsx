"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { CoreSceneCanvas } from "@/components/fx/CoreSceneCanvas";
import { CornerBrackets } from "@/components/hud/CornerBrackets";
import { TextScramble } from "@/components/fx/TextScramble";

export default function DeployPage() {
  const modalRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    modalRef.current?.showModal();
  };

  return (
    <div className="mx-auto max-w-[1680px] px-4 pb-20 pt-12 sm:px-8">
      <div className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
        <span>
          <span className="mr-2 text-[#AD8AFF]">◈</span>
          SECTION C/3 // DEPLOYMENT PORTAL
        </span>
        <span>DIGINEX / V2030 1125</span>
      </div>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: 3D Core on Pedestal */}
        <div className="relative h-[420px] border border-white/15 bg-[#0C0C0C] lg:col-span-6">
          <CornerBrackets />
          <div className="pointer-events-none absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
            OBSIDIAN_PEDESTAL // CORE_V4
          </div>
          <CoreSceneCanvas dark pedestal />
        </div>

        {/* Right: Synopsis & Chamfered CTAs */}
        <div className="relative border border-white/15 bg-[#0C0C0C] p-8 lg:col-span-6 sm:p-10">
          <CornerBrackets />
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
            ONE DEMO. SIX PLATFORMS. ZERO OBLIGATION.
          </div>
          <h1 className="mt-4 font-sans text-3xl font-normal leading-[1.05] tracking-tight sm:text-5xl">
            <TextScramble
              text="THE FUTURE DOESN'T WAIT. NEITHER SHOULD YOU."
              triggerOnView={false}
            />
          </h1>
          <p className="mt-6 font-mono text-xs leading-relaxed text-white/70 sm:text-sm">
            IN 2030, DIGINEXAI UNIFIES SIX AUTONOMOUS PLATFORMS INTO ONE
            OPERATING MIND. DEPLOY ONESTUDIO, SHIELD, ASSIST, FLOW, ETHERA, AND
            SYNAPSE ACROSS YOUR ORGANIZATION.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={openModal}
              className="chamfer bg-white px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#AD8AFF]"
            >
              SCHEDULE DEMO ↗
            </button>
            <Link
              href="/archive"
              className="chamfer border border-white/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
            >
              ENTER ARCHIVE_09
            </Link>
          </div>
        </div>
      </div>

      {/* Native <dialog> modal per Modern Web Guidance */}
      <dialog
        ref={modalRef}
        aria-labelledby="demo-dialog-title"
        className="chamfer w-full max-w-md border border-white/20 bg-[#0C0C0C] p-6 text-white shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <h1
            id="demo-dialog-title"
            className="font-sans text-lg font-semibold uppercase tracking-tight"
          >
            REQUEST DIGINEXAI BRIEFING
          </h1>
          <form method="dialog">
            <button
              type="submit"
              className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-[#AD8AFF]"
            >
              CLOSE [ESC]
            </button>
          </form>
        </div>

        {submitted ? (
          <div className="py-6 text-center font-mono text-xs">
            <p className="text-[#AD8AFF]">TRANSMISSION LOGGED // LOG 567 G _</p>
            <p className="mt-2 text-white/75">
              Our systems architect will contact you with your sandbox key.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4 font-mono text-xs"
          >
            <div>
              <label
                htmlFor="deploy-email"
                className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-white/60"
              >
                ORGANIZATION EMAIL
              </label>
              <input
                id="deploy-email"
                name="email"
                type="email"
                required
                placeholder="architect@enterprise.ai"
                className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="deploy-platform"
                className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-white/60"
              >
                PRIMARY PLATFORM INTEREST
              </label>
              <select
                id="deploy-platform"
                name="platform"
                className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
              >
                <option>Full 6-Platform Ecosystem</option>
                <option>DigiNex OneStudio</option>
                <option>DigiNex Shield</option>
                <option>DigiNex Assist</option>
                <option>DigiNex Flow</option>
                <option>DigiNex Ethera</option>
                <option>DigiNex Synapse</option>
              </select>
            </div>
            <button
              type="submit"
              className="chamfer w-full bg-[#AD8AFF] py-3 font-semibold uppercase tracking-[0.2em] text-black hover:opacity-90"
            >
              TRANSMIT REQUEST ↗
            </button>
          </form>
        )}
      </dialog>
    </div>
  );
}
