import Link from "next/link";
import { WorkflowBuilder } from "@/components/commerce/WorkflowBuilder";
import { BeforeAfterWorkflow } from "@/components/commerce/BeforeAfterWorkflow";
import { CASE_STUDIES } from "@/lib/diginex-data";
import { assetPath } from "@/lib/asset-path";

export default function EngineeringPage() {
  const proof = CASE_STUDIES.filter((c) => c.engineSlug === "engineering");

  return (
    <div className="mx-auto max-w-[1680px] space-y-20 px-4 pb-24 pt-12 sm:px-8">
      {/* 1. Hero with subtle low-opacity background video */}
      <section className="relative overflow-hidden rounded-3xl border border-current/10 px-6 py-12 sm:px-10 sm:py-16">
        <video
          src={assetPath("/videos/gemini_generated_video_0769c1a4.mp4")}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] mix-blend-screen"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 85% at 70% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 70% 45%, black 35%, transparent 100%)",
          }}
        />
        <div className="relative z-10 max-w-4xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00F2FF]">
            02 / BUILD ENGINE · CUSTOM AI & SOFTWARE PRODUCT ENGINEERING
          </div>
          <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Build the systems your operation cannot buy off the shelf.
          </h1>
          <p className="mt-6 text-base leading-relaxed opacity-85 sm:text-lg">
            From customer portals and vertical SaaS products to AI agents and
            automated workflows, DiginexAI designs products around how your team
            actually works. Every system is built with clear rules, human
            approval points, role-based access, and measurable performance
            targets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/assessment?challenge=operational-bottleneck"
              className="chamfer bg-[#00F2FF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
            >
              Map an operational bottleneck ↗
            </Link>
            <Link
              href="/operating-model"
              className="chamfer border border-current/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
            >
              Explore Operating Model
            </Link>
          </div>
        </div>
      </section>

      {/* 2 & 3. Work Categories */}
      <section className="border-t border-current/15 pt-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00F2FF]">
          WHAT DIGINEXAI BUILDS
        </div>
        <h2 className="mt-2 font-sans text-3xl font-semibold">
          Products, portals, and governed automation
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Custom Web & Mobile Applications", d: "Client-facing portals and operational workspaces built around your exact domain." },
            { t: "AI Agents & Knowledge Assistants", d: "Source-grounded copilots for internal operations, triage, and service delivery." },
            { t: "Workflow Automation", d: "Deterministic routing connecting CRMs, ERPs, document queues, and teams." },
            { t: "Vertical SaaS Platforms", d: "Multi-tenant products with clean API boundaries and role-based access." },
            { t: "Integrations & Guardrails", d: "Explicit approval gates, fallback paths, and least-privilege permissions." },
            { t: "Observability & Audit Logs", d: "Traceable event logs and latency/error telemetry across every automated step." },
          ].map((c) => (
            <div key={c.t} className="glass-panel rounded-2xl border border-current/15 p-6">
              <h3 className="font-sans text-lg font-semibold">{c.t}</h3>
              <p className="mt-2 text-sm opacity-75">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Workflow Builder */}
      <section className="space-y-8 border-t border-current/15 pt-16">
        <div className="overflow-hidden rounded-2xl border border-current/15">
          <video
            src={assetPath("/videos/WorkFlow_LANDSCAPE 4sec.mp4")}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Automated operational workflow visual"
            className="max-h-[380px] w-full object-cover"
          />
        </div>
        <WorkflowBuilder />
      </section>

      {/* Before / After */}
      <section className="border-t border-current/15 pt-16">
        <BeforeAfterWorkflow
          title="FROM MANUAL QUEUES TO GOVERNED WORKFLOWS"
          before={[
            "Requests triaged manually across inboxes and spreadsheets",
            "No standard audit trail for approvals or exceptions",
            "Disconnected portals forcing duplicate data entry",
          ]}
          intervention="Custom triage portal + AI-assisted classification paused at explicit human approval gates."
          after={[
            "Structured intake with automated routing and priority",
            "Human sign-off enforced before external or financial actions",
            "Complete audit event history per request",
          ]}
          measure="Median queue turnaround time & exception rate"
        />
      </section>

      {/* 5 & 6. Delivery Approach & Proof */}
      <section className="grid gap-10 border-t border-current/15 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00F2FF]">
            DELIVERY & ARCHITECTURE PRINCIPLES
          </div>
          <h2 className="mt-2 font-sans text-2xl font-semibold">
            Discover → Prototype → Build → Validate → Operate
          </h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Every system follows five engineering guardrails: clean domain
            boundaries, least-privilege access, full observability, automated
            testability, and explicit human override.
          </p>
        </div>
        <div className="lg:col-span-6">
          {proof.map((cs) => (
            <div key={cs.slug} className="border border-current/15 bg-[var(--c-surface-card)] p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4A047]">
                {cs.publishStatus}
              </div>
              <h3 className="mt-2 font-sans text-xl font-semibold">{cs.title}</h3>
              <p className="mt-2 text-sm opacity-80">{cs.outcome}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CTA */}
      <section className="glass-panel flex flex-col justify-between gap-6 rounded-3xl border border-current/15 p-8 sm:p-12 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-sans text-2xl font-semibold sm:text-3xl">
            Map an operational bottleneck
          </h2>
          <p className="mt-2 max-w-xl text-sm opacity-80">
            Scope your product, portal, or governed automation workflow with our
            engineering lead.
          </p>
        </div>
        <Link
          href="/assessment?challenge=operational-bottleneck"
          className="chamfer shrink-0 bg-[#00F2FF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
        >
          Map a bottleneck ↗
        </Link>
      </section>
    </div>
  );
}
