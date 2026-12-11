"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ENGINES, EngineSlug } from "@/lib/diginex-data";

const OUTCOMES: { id: EngineSlug; label: string }[] = [
  { id: "growth", label: "Qualified demand, brand authority & search/AI visibility" },
  { id: "engineering", label: "Operational speed, workflow automation & custom software" },
  { id: "esg-regtech", label: "Traceable ESG reporting, carbon & supply-chain intelligence" },
];

const MATURITY = ["Exploring", "Active pilots", "Live workflows", "Scaled enterprise use"];
const HORIZONS = ["Immediate (30–60 days)", "Next quarter (90 days)", "6–12 month roadmap"];

export function AssessmentForm() {
  const [step, setStep] = useState(1);
  const [outcome, setOutcome] = useState<EngineSlug>("growth");
  const [bottleneck, setBottleneck] = useState("");
  const [teamSize, setTeamSize] = useState("10–50");
  const [maturity, setMaturity] = useState(MATURITY[0]);
  const [horizon, setHorizon] = useState(HORIZONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const recommended = ENGINES.find((e) => e.slug === outcome) ?? ENGINES[0];

  const handleNext = () => {
    setError(null);
    if (step === 2 && !bottleneck.trim()) {
      setError("Please briefly describe the bottleneck you want to address.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and work email.");
      return;
    }
    if (!privacyAccepted) {
      setError("Please acknowledge the privacy notice before submitting.");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-2xl border border-[#AD8AFF]/50 p-6 sm:p-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
          ASSESSMENT LOGGED // DIRECTIONAL STARTING POINT
        </div>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight">
          Recommended starting point: {recommended.label}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-85">
          Based on your answers ({maturity}, {horizon}), begin with a focused
          discovery and baseline assessment under our{" "}
          <strong>{recommended.title}</strong> practice. This result is
          directional and does not replace technical, legal, compliance, or
          security review.
        </p>

        <div className="mt-6 border border-current/15 bg-[var(--c-surface-card)] p-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A047]">
            FOCUS SUMMARY
          </div>
          <p className="mt-2 text-sm">
            <strong>Primary bottleneck:</strong> {bottleneck || "Strategic alignment"}
          </p>
          <p className="mt-1 text-sm opacity-80">
            <strong>Team size:</strong> {teamSize} · <strong>Contact:</strong>{" "}
            {name} ({email})
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={recommended.href}
            className="chamfer bg-[#AD8AFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
          >
            Explore {recommended.label} ↗
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="chamfer border border-current/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
          >
            Start another assessment
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-2xl border border-current/15 p-6 sm:p-10"
      noValidate
    >
      <div className="mb-8 flex items-center justify-between border-b border-current/10 pb-4 font-mono text-[11px] uppercase tracking-[0.2em]">
        <span className="text-[#AD8AFF]">STEP {step} OF 4</span>
        <Link href="/contact" className="opacity-70 underline hover:opacity-100">
          Prefer direct contact?
        </Link>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-sans text-2xl font-semibold">
            1. Which outcome matters most right now?
          </h2>
          <div className="grid gap-3">
            {OUTCOMES.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setOutcome(o.id)}
                className={`chamfer-sm border p-4 text-left text-sm font-medium transition ${
                  outcome === o.id
                    ? "border-[#AD8AFF] bg-[#AD8AFF]/15"
                    : "border-current/20 hover:border-current/50"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-sans text-2xl font-semibold">
            2. Which bottleneck is most costly?
          </h2>
          <div>
            <label
              htmlFor="assess-bottleneck"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-75"
            >
              Operational or growth bottleneck *
            </label>
            <textarea
              id="assess-bottleneck"
              name="bottleneck"
              rows={3}
              value={bottleneck}
              onChange={(e) => setBottleneck(e.target.value)}
              placeholder="Example: Lead handoffs are manual, or sustainability data lives across disconnected spreadsheets."
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] p-3 text-sm focus:border-[#AD8AFF] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="assess-team"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-75"
            >
              Team size
            </label>
            <select
              id="assess-team"
              name="teamSize"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
            >
              <option value="1–10">1–10</option>
              <option value="10–50">10–50</option>
              <option value="50–250">50–250</option>
              <option value="250+">250+</option>
            </select>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="font-sans text-2xl font-semibold">
            3. Current AI maturity & time horizon
          </h2>
          <div>
            <label
              htmlFor="assess-maturity"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-75"
            >
              Current AI maturity
            </label>
            <select
              id="assess-maturity"
              name="maturity"
              value={maturity}
              onChange={(e) => setMaturity(e.target.value)}
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
            >
              {MATURITY.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="assess-horizon"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-75"
            >
              Desired time horizon
            </label>
            <select
              id="assess-horizon"
              name="horizon"
              value={horizon}
              onChange={(e) => setHorizon(e.target.value)}
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
            >
              {HORIZONS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h2 className="font-sans text-2xl font-semibold">
            4. Contact details & privacy acknowledgement
          </h2>
          <p className="text-xs opacity-70">
            Do not submit confidential client documentation or regulated source
            data through this public form.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="assess-name"
                className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
              >
                Full name *
              </label>
              <input
                id="assess-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="assess-email"
                className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
              >
                Work email *
              </label>
              <input
                id="assess-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="assess-company"
              className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
            >
              Organisation
            </label>
            <input
              id="assess-company"
              name="organization"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 text-sm focus:border-[#AD8AFF] focus:outline-none"
            />
          </div>

          <div className="space-y-2.5 pt-2 text-sm">
            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                className="mt-1"
              />
              <span>
                I acknowledge the{" "}
                <Link href="/privacy" className="underline">
                  Privacy Policy
                </Link>{" "}
                for handling this assessment enquiry. *
              </span>
            </label>
            <label className="flex items-start gap-2.5 opacity-80">
              <input
                type="checkbox"
                checked={marketingOptIn}
                onChange={(e) => setMarketingOptIn(e.target.checked)}
                className="mt-1"
              />
              <span>
                Optional: Send occasional Archive Intelligence research updates.
              </span>
            </label>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 font-mono text-xs text-[#FF6B6B]">
          {error}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-current/10 pt-5">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setStep((s) => s - 1);
            }}
            className="chamfer-sm border border-current/25 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
          >
            ← Back
          </button>
        ) : (
          <span />
        )}

        {step < 4 ? (
          <button
            type="button"
            onClick={handleNext}
            className="chamfer bg-[var(--c-surface-ink)] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-surface-bg)] hover:bg-[#AD8AFF] hover:text-black"
          >
            Continue →
          </button>
        ) : (
          <button
            type="submit"
            className="chamfer bg-[#AD8AFF] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
          >
            Get Recommended Starting Point ↗
          </button>
        )}
      </div>
    </form>
  );
}
