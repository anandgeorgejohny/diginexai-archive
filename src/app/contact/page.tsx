"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete all required fields.");
      return;
    }
    if (!consent) {
      setError("Please acknowledge the Privacy Policy before submitting.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 pb-24 pt-12 sm:px-8">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          DIRECT CONTACT
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-5xl">
          Start a conversation with DiginexAI
        </h1>
        <p className="mt-4 text-base opacity-80">
          Prefer a structured diagnostic instead?{" "}
          <Link href="/assessment" className="text-[#AD8AFF] underline">
            Take the Strategic Assessment
          </Link>
          .
        </p>
      </div>

      {sent ? (
        <div className="glass-panel rounded-2xl border border-[#36D399]/50 p-8">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#36D399]">
            ENQUIRY RECEIVED
          </div>
          <h2 className="mt-2 font-sans text-2xl font-semibold">
            Thank you, {name}.
          </h2>
          <p className="mt-2 text-sm opacity-80">
            Your enquiry has been logged for review. Do not share confidential
            client or regulated source files until a dedicated channel is
            established.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel space-y-5 rounded-2xl border border-current/15 p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
              >
                Full name *
              </label>
              <input
                id="contact-name"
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
                htmlFor="contact-email"
                className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
              >
                Work email *
              </label>
              <input
                id="contact-email"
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
              htmlFor="contact-message"
              className="mb-1 block font-mono text-[11px] uppercase tracking-[0.16em] opacity-75"
            >
              How can we help? *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Briefly describe your growth, engineering, or ESG intelligence goal (no sensitive data)."
              className="w-full border border-current/25 bg-[var(--c-surface-bg)] p-3 text-sm focus:border-[#AD8AFF] focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1"
            />
            <span>
              I acknowledge the{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              . *
            </span>
          </label>

          {error && (
            <p role="alert" className="font-mono text-xs text-[#FF6B6B]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="chamfer bg-[#AD8AFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
          >
            Send Enquiry ↗
          </button>
        </form>
      )}
    </div>
  );
}
