"use client";

import React, { useState } from "react";

const TRIGGERS = [
  { id: "inbound-lead", label: "High-value inbound assessment" },
  { id: "document-intake", label: "Vendor or compliance document intake" },
  { id: "support-triage", label: "Complex client support escalation" },
];

const GATES = [
  { id: "manager-signoff", label: "Team Lead Approval Gate" },
  { id: "compliance-check", label: "Compliance & Policy Sign-Off" },
  { id: "dual-control", label: "Dual-Control Release Gate" },
];

const ACTIONS = [
  { id: "crm-route", label: "Assign owner & create brief in CRM" },
  { id: "portal-update", label: "Update client portal status & checklist" },
  { id: "audit-package", label: "Archive verified evidence & notify team" },
];

export function WorkflowBuilder() {
  const [trigger, setTrigger] = useState(TRIGGERS[0]);
  const [gate, setGate] = useState(GATES[0]);
  const [action, setAction] = useState(ACTIONS[0]);

  const steps = [
    { step: "01 // TRIGGER", title: trigger.label },
    { step: "02 // INPUTS", title: "Validated schema + institutional context" },
    { step: "03 // DECISION", title: "AI-assisted classification & risk tiering" },
    { step: "04 // HUMAN APPROVAL", title: gate.label },
    { step: "05 // ACTION", title: action.label },
    { step: "06 // AUDIT EVENT", title: "Immutable timestamp, owner & evidence log" },
  ];

  return (
    <div
      id="builder"
      className="glass-panel rounded-2xl border border-current/15 p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00F2FF]">
            CONCEPTUAL WORKFLOW SEQUENCE
          </div>
          <h3 className="mt-1 font-sans text-2xl font-semibold tracking-tight">
            Interactive Governed Workflow Builder
          </h3>
        </div>
        <span className="chamfer-sm border border-[#D4A047]/40 bg-[#D4A047]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A047]">
          Conceptual architecture
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="wf-trigger"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-70"
          >
            1. Select Trigger
          </label>
          <select
            id="wf-trigger"
            value={trigger.id}
            onChange={(e) =>
              setTrigger(TRIGGERS.find((t) => t.id === e.target.value) ?? TRIGGERS[0])
            }
            className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 font-sans text-sm focus:border-[#00F2FF] focus:outline-none"
          >
            {TRIGGERS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="wf-gate"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-70"
          >
            2. Human Approval Gate
          </label>
          <select
            id="wf-gate"
            value={gate.id}
            onChange={(e) =>
              setGate(GATES.find((g) => g.id === e.target.value) ?? GATES[0])
            }
            className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 font-sans text-sm focus:border-[#00F2FF] focus:outline-none"
          >
            {GATES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="wf-action"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] opacity-70"
          >
            3. Execution Action
          </label>
          <select
            id="wf-action"
            value={action.id}
            onChange={(e) =>
              setAction(ACTIONS.find((a) => a.id === e.target.value) ?? ACTIONS[0])
            }
            className="w-full border border-current/25 bg-[var(--c-surface-bg)] px-3 py-2.5 font-sans text-sm focus:border-[#00F2FF] focus:outline-none"
          >
            {ACTIONS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <li
            key={s.step}
            className="border border-current/15 bg-[var(--c-surface-card)] p-4"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00F2FF]">
              {s.step}
            </div>
            <div className="mt-1.5 font-sans text-sm font-medium">{s.title}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
