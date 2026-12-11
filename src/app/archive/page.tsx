"use client";

import React, { useState } from "react";
import { ARCHIVE_STAGES } from "@/lib/diginex-data";
import { WebcamTerminal } from "@/components/archive/WebcamTerminal";
import { CharacterSession } from "@/components/archive/CharacterSession";
import { TextScramble } from "@/components/fx/TextScramble";
import { CornerBrackets } from "@/components/hud/CornerBrackets";

const VALID_PASSKEYS = ["MEMORY", "FUSION"];

export default function ArchivePage() {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setErrorMsg(null);

    if (clean && idx < 5) {
      const nextInput = document.getElementById(`passkey-box-${idx + 1}`);
      nextInput?.focus();
    }

    const joined = next.join("");
    if (joined.length === 6) {
      if (VALID_PASSKEYS.includes(joined)) {
        setUnlocked(true);
      } else {
        setErrorMsg("INVALID PASSKEY // HINT: MEMORY OR FUSION");
      }
    }
  };

  const handleQuickFill = () => {
    setDigits(["M", "E", "M", "O", "R", "Y"]);
    setErrorMsg(null);
    setUnlocked(true);
  };

  return (
    <div className="mx-auto max-w-[1680px] px-4 pb-20 pt-12 sm:px-8">
      {/* Top Telemetry Row */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.22em] opacity-70">
        <span>
          <span className="mr-2 text-[#AD8AFF]">◈</span>
          ARCHIVE_09 // MEMORIES & BIOMETRIC OS
        </span>
        <span>CONNECTED: 1, ENGINE: WEBGL2 / CANVAS, 60 FPS</span>
      </div>

      {!unlocked ? (
        /* PASSKEY GATE */
        <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center text-center">
          <div className="relative flex w-full flex-col items-center border border-current/20 bg-[var(--c-surface-card)] p-8 backdrop-blur-md sm:p-12">
            <CornerBrackets />

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#AD8AFF]/60 font-mono text-lg text-[#AD8AFF]">
              ◈
            </div>

            <div className="font-mono text-[11px] uppercase tracking-[0.24em] opacity-60">
              LOG 987 ZX _ // RESTRICTED CLEARANCE
            </div>

            <h1 className="mt-3 font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
              <TextScramble text="ENTER PASSKEY" triggerOnView={false} />
            </h1>

            <p className="mt-3 max-w-md font-mono text-xs opacity-70">
              Input the 6-character onboarding passkey from US to unlock the
              four-stage DiginexAI workspace.
            </p>

            {/* 6-character OTP-style passkey inputs */}
            <div className="mt-8 flex items-center gap-2 sm:gap-3">
              {digits.map((ch, idx) => (
                <input
                  key={idx}
                  id={`passkey-box-${idx}`}
                  name={`passkey-${idx}`}
                  autoComplete="one-time-code"
                  type="text"
                  inputMode="text"
                  maxLength={1}
                  value={ch}
                  aria-label={`Passkey character ${idx + 1}`}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  className="chamfer-sm h-12 w-10 border border-current/30 bg-white/60 text-center font-mono text-lg font-bold uppercase text-[#343849] focus:border-[#AD8AFF] focus:outline-none sm:h-14 sm:w-12"
                />
              ))}
            </div>

            {errorMsg && (
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF9900]">
                {errorMsg}
              </p>
            )}

            <button
              type="button"
              onClick={handleQuickFill}
              className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF] underline underline-offset-4 hover:opacity-80"
            >
              AUTO-FILL PASSKEY (MEMORY)
            </button>
          </div>
        </section>
      ) : (
        /* UNLOCKED 4-STAGE DOSSIER + WEBCAM TERMINAL */
        <section>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
                CLEARANCE GRANTED // PASSKEY VERIFIED
              </div>
              <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
                <TextScramble text="DIGINEXAI ONBOARDING ARCHIVE" triggerOnView={false} />
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setCameraOpen((v) => !v)}
              className="chamfer bg-[#AD8AFF] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black hover:opacity-90"
            >
              {cameraOpen ? "HIDE BIOMETRIC TERMINAL" : "LAUNCH BIOMETRIC TERMINAL"}
            </button>
          </div>

          {cameraOpen && (
            <div className="mb-10">
              <WebcamTerminal onClose={() => setCameraOpen(false)} />
            </div>
          )}

          <CharacterSession onLaunchCamera={() => setCameraOpen(true)} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARCHIVE_STAGES.map((st) => {
              const isInProgress = st.status === "IN PROGRESS";
              return (
                <div
                  key={st.stage}
                  className={`relative flex flex-col justify-between border p-6 backdrop-blur-md ${
                    isInProgress
                      ? "border-[#AD8AFF] bg-[#AD8AFF]/10"
                      : "border-current/15 bg-[var(--c-surface-card)]"
                  }`}
                >
                  <CornerBrackets />
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span className="folder-tab bg-current/10 px-3 py-1">
                        {st.stage} // {st.date}
                      </span>
                      <span
                        className={`chamfer-sm px-2.5 py-1 font-semibold ${
                          st.status === "COMPLETED"
                            ? "bg-[#00D4AA]/20 text-[#008f73]"
                            : st.status === "IN PROGRESS"
                            ? "bg-[#AD8AFF] text-black"
                            : "bg-current/10 opacity-60"
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>

                    <h2 className="mt-5 font-sans text-2xl font-semibold tracking-tight">
                      {st.title}
                    </h2>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">
                      {st.lead}
                    </div>
                    <p className="mt-4 font-mono text-xs leading-relaxed opacity-80">
                      {st.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="opacity-55">{st.code}</span>
                    {isInProgress ? (
                      <button
                        type="button"
                        onClick={() => setCameraOpen(true)}
                        className="chamfer-sm bg-[#AD8AFF] px-4 py-1.5 font-semibold text-black hover:opacity-90"
                      >
                        PROCEED ↗
                      </button>
                    ) : (
                      <span className="opacity-45">{st.status}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
