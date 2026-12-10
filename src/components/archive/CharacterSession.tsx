"use client";

import React, { useEffect, useRef, useState } from "react";
import { CornerBrackets } from "@/components/hud/CornerBrackets";
import { TextScramble } from "@/components/fx/TextScramble";
import { Send, Camera, Terminal } from "lucide-react";

export interface ArchiveCharacter {
  id: "reeves" | "voss";
  name: string;
  role: string;
  node: string;
  accent: string;
  greeting: string;
  prompts: string[];
}

const CHARACTERS: ArchiveCharacter[] = [
  {
    id: "reeves",
    name: "US",
    role: "SYNAPSE LEAD // INTERACTIVE ADVISOR",
    node: "NODE 02 // LIVE",
    accent: "#AD8AFF",
    greeting:
      "Connected with US. Tell us which operational bottleneck you want to solve first—automation, compliance, security, or workspace orchestration.",
    prompts: [
      "Run Biometric Scan",
      "How does Synapse protect my data?",
      "Explain the Six-Platform Fusion",
    ],
  },
  {
    id: "voss",
    name: "CLARA VOSS",
    role: "CORE ARCHITECT // ETHERA & FLOW",
    node: "NODE 01 // LOG 104 A _",
    accent: "#00D4AA",
    greeting:
      "Clara Voss online. Every fragmented tool your organization runs leaves telemetry blind spots. Ready to map OneStudio, Shield, Assist, Flow, Ethera, and Synapse into one mind?",
    prompts: [
      "Initialize Six-Platform Sync",
      "How fast does Flow automate?",
      "Show Shield security posture",
    ],
  },
];

interface ChatMessage {
  id: string;
  sender: "character" | "user";
  text: string;
  timestamp: string;
}

function getCharacterReply(charId: "reeves" | "voss", input: string): string {
  const q = input.toLowerCase();
  if (q.includes("scan") || q.includes("biometric") || q.includes("camera")) {
    return "Optical handshake ready. Click 'LAUNCH OPTICAL STREAM' below—all dithering and Braille matrix shaders execute 100% locally in your browser with zero cloud uploads.";
  }
  if (q.includes("shield") || q.includes("security") || q.includes("protect") || q.includes("data")) {
    return "DigiNex Shield enforces zero-trust attestation at 99.98% threat-block precision. Local optical streams never leave your device memory.";
  }
  if (q.includes("flow") || q.includes("automate") || q.includes("fast")) {
    return "DigiNex Flow processes over 100M+ autonomous decisions per month with deterministic replay and sub-second webhook recovery.";
  }
  if (q.includes("sync") || q.includes("six") || q.includes("fusion") || q.includes("platform")) {
    return "OneStudio creates, Shield defends, Assist governs compliance, Flow automates, Ethera reasons across 1,024+ nodes, and Synapse senses your environment—unified as one operating mind.";
  }
  return charId === "reeves"
    ? "Signal logged to Archive_09. Proceed with biometric calibration or select another diagnostic query to continue your Synapse onboarding."
    : "Architecture vector recorded in Ethera memory graph. Your DiginexAI deployment profile is primed for Stage 3 synchronization.";
}

export function CharacterSession({
  onLaunchCamera,
}: {
  onLaunchCamera: () => void;
}) {
  const [selectedId, setSelectedId] = useState<"reeves" | "voss">("reeves");
  const activeChar = CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      sender: "character",
      text: CHARACTERS[0].greeting,
      timestamp: "00:01",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  const switchCharacter = (char: ArchiveCharacter) => {
    setSelectedId(char.id);
    setTyping(false);
    setMessages([
      {
        id: `init-${char.id}-${Date.now()}`,
        sender: "character",
        text: char.greeting,
        timestamp: new Date().toTimeString().slice(0, 5),
      },
    ]);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const now = new Date().toTimeString().slice(0, 5);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed, timestamp: now },
    ]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getCharacterReply(selectedId, trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: "character",
          text: reply,
          timestamp: new Date().toTimeString().slice(0, 5),
        },
      ]);
      setTyping(false);
    }, 550);
  };

  return (
    <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Two Selectable Futuristic Characters */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-65">
          SELECT COUNSELOR // 02 ACTIVE ENTITIES
        </div>

        {CHARACTERS.map((char) => {
          const active = char.id === selectedId;
          return (
            <button
              key={char.id}
              type="button"
              onClick={() => switchCharacter(char)}
              className={`relative flex items-center gap-4 border p-4 text-left transition-all ${
                active
                  ? "border-[#AD8AFF] bg-[#AD8AFF]/10"
                  : "border-current/15 bg-[var(--c-surface-card)] hover:border-current/40"
              }`}
            >
              <CornerBrackets />
              {/* Futuristic Wireframe Portrait Emblem */}
              <div
                className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-current/25 bg-[#0C0C0C]"
                style={{ borderColor: active ? char.accent : undefined }}
              >
                <svg
                  viewBox="0 0 48 48"
                  className="h-11 w-11"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="18"
                    r="8"
                    stroke={char.accent}
                    strokeWidth="1.5"
                  />
                  <path
                    d="M10 40c0-7.732 6.268-14 14-14s14 6.268 14 14"
                    stroke="white"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="4"
                    y1="24"
                    x2="44"
                    y2="24"
                    stroke={char.accent}
                    strokeOpacity="0.4"
                    strokeDasharray="2 2"
                  />
                </svg>
                <span
                  className="absolute bottom-1 right-1 h-2 w-2 rounded-full"
                  style={{ background: char.accent }}
                />
              </div>

              <div className="min-w-0 flex-1">
                <div
                  className="font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: char.accent }}
                >
                  {char.node}
                </div>
                <div className="mt-0.5 font-sans text-lg font-semibold tracking-tight">
                  {char.name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  {char.role}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Interactive Futuristic Chat Terminal */}
      <div className="relative flex h-[430px] flex-col justify-between border border-current/20 bg-[#0C0C0C] text-white lg:col-span-7">
        <CornerBrackets />

        {/* Terminal Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-[#AD8AFF]" />
            <span>UPLINK // {activeChar.name}</span>
          </span>
          <button
            type="button"
            onClick={onLaunchCamera}
            className="chamfer-sm flex items-center gap-1.5 bg-[#AD8AFF] px-3 py-1 font-semibold text-black hover:opacity-90"
          >
            <Camera className="h-3 w-3" />
            <span>LAUNCH OPTICAL STREAM</span>
          </button>
        </div>

        {/* Message Stream */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto p-5 font-mono text-xs"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <span className="mb-1 text-[9px] uppercase tracking-[0.2em] text-white/45">
                {m.sender === "user" ? "OPERATOR // YOU" : activeChar.name} ·{" "}
                {m.timestamp}
              </span>
              <div
                className={`chamfer-sm max-w-[88%] border px-4 py-2.5 leading-relaxed ${
                  m.sender === "user"
                    ? "border-[#AD8AFF]/50 bg-[#AD8AFF]/15 text-white"
                    : "border-white/15 bg-white/[0.04] text-white/90"
                }`}
              >
                {m.sender === "character" ? (
                  <TextScramble text={m.text} speedMs={10} triggerOnView={false} />
                ) : (
                  m.text
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#AD8AFF]">
              DECODING TRANSMISSION...
            </div>
          )}
        </div>

        {/* Quick Prompts + Input */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {activeChar.prompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="border border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-[#AD8AFF] hover:text-[#AD8AFF]"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Transmit message to ${activeChar.name}...`}
              aria-label="Message counselor"
              className="flex-1 border border-white/20 bg-black px-3 py-2 font-mono text-xs text-white placeholder:text-white/35 focus:border-[#AD8AFF] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="chamfer-sm flex items-center gap-1.5 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-[#AD8AFF]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>SEND</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
