"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CoreSceneCanvas } from "@/components/fx/CoreSceneCanvas";
import { CornerBrackets } from "@/components/hud/CornerBrackets";

export default function DeployPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [engine, setEngine] = useState("Growth Engine");
  const [challenge, setChallenge] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-[1680px] px-4 pb-24 pt-12 sm:px-8">
      <div className="mb-8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
        <span>STRATEGIC ASSESSMENT & WORKING SESSION</span>
        <span>DIGINEXAI</span>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left: Accessible Semantic H1 + 3D Visual */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <h1 className="font-sans text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl">
              Start with one high-value operational challenge.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Bring us the workflow, customer journey, product opportunity, or
              governance challenge that matters most. We will help you define
              the right starting point, the evidence needed, and a practical
              next move.
            </p>
          </div>

          <div className="relative h-[340px] border border-white/15 bg-[#0C0C0C]">
            <CornerBrackets />
            <CoreSceneCanvas dark pedestal />
          </div>
        </div>

        {/* Right: Accessible Working Session Form */}
        <div className="relative border border-white/15 bg-[#0C0C0C] p-6 sm:p-10 lg:col-span-6">
          <CornerBrackets />
          {submitted ? (
            <div className="py-10">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D399]">
                REQUEST RECEIVED
              </div>
              <h2 className="mt-2 font-sans text-2xl font-semibold">
                Working session request logged for {name}
              </h2>
              <p className="mt-3 text-sm text-white/75">
                Selected focus: <strong>{engine}</strong>. We will follow up via{" "}
                {email}.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="chamfer mt-6 border border-white/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-white"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!consent) return;
                setSubmitted(true);
              }}
              className="space-y-4 text-sm"
            >
              <h2 className="font-sans text-2xl font-semibold">
                Schedule a working session
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="deploy-name"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/65"
                  >
                    Full name *
                  </label>
                  <input
                    id="deploy-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="deploy-email"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/65"
                  >
                    Work email *
                  </label>
                  <input
                    id="deploy-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="deploy-company"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/65"
                  >
                    Company
                  </label>
                  <input
                    id="deploy-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="deploy-engine"
                    className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/65"
                  >
                    Selected engine
                  </label>
                  <select
                    id="deploy-engine"
                    name="engine"
                    value={engine}
                    onChange={(e) => setEngine(e.target.value)}
                    className="w-full border border-white/20 bg-black px-3 py-2.5 text-white focus:border-[#AD8AFF] focus:outline-none"
                  >
                    <option value="Growth Engine">Growth Engine</option>
                    <option value="AI & Software Engineering">
                      AI & Software Engineering
                    </option>
                    <option value="ESG & RegTech Intelligence">
                      ESG & RegTech Intelligence
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="deploy-challenge"
                  className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-white/65"
                >
                  Challenge summary *
                </label>
                <textarea
                  id="deploy-challenge"
                  name="challenge"
                  rows={3}
                  required
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  placeholder="Describe the bottleneck or goal without including confidential source data."
                  className="w-full border border-white/20 bg-black p-3 text-white focus:border-[#AD8AFF] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-white/80">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  I acknowledge the{" "}
                  <Link href="/privacy" className="underline">
                    Privacy Policy
                  </Link>{" "}
                  for this enquiry. *
                </span>
              </label>

              <button
                type="submit"
                className="chamfer w-full bg-[#AD8AFF] py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black hover:opacity-90"
              >
                Submit Working Session Request ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
