import Link from "next/link";
import { BeforeAfterWorkflow } from "@/components/commerce/BeforeAfterWorkflow";
import { CASE_STUDIES } from "@/lib/diginex-data";
import { assetPath } from "@/lib/asset-path";

const DATA_JOURNEY = [
  "01 // Source",
  "02 // Validation",
  "03 // Control",
  "04 // Narrative & Reporting",
  "05 // Review",
  "06 // Audit Trail",
];

export default function EsgRegtechPage() {
  const proof = CASE_STUDIES.filter((c) => c.engineSlug === "esg-regtech");

  return (
    <div className="mx-auto max-w-[1680px] space-y-20 px-4 pb-24 pt-12 sm:px-8">
      {/* 1. Hero with subtle low-opacity background image */}
      <section className="relative overflow-hidden rounded-3xl border border-current/10 px-6 py-12 sm:px-10 sm:py-16">
        <img
          src={assetPath("/media/image-gen-6(2).png")}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-screen"
          style={{
            maskImage:
              "radial-gradient(ellipse 85% 85% at 70% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 70% 45%, black 35%, transparent 100%)",
          }}
        />
        <div className="relative z-10 max-w-4xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4A047]">
            03 / TRUST ENGINE · ENTERPRISE & ESG REGTECH INTELLIGENCE
          </div>
          <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Turn fragmented sustainability and compliance data into decisions
            that leaders, auditors, and investors can trust.
          </h1>
          <p className="mt-6 text-base leading-relaxed opacity-85 sm:text-lg">
            DiginexAI helps organisations structure ESG reporting, carbon
            intelligence, supplier risk, human-rights due diligence, and
            sustainability analytics into governed operational systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/assessment?challenge=esg-reporting"
              className="chamfer bg-[#D4A047] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#071827] hover:bg-[#D8A45B]"
            >
              Discuss ESG intelligence ↗
            </Link>
            <Link
              href="/trust"
              className="chamfer border border-current/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
            >
              Trust & Governance Standards
            </Link>
          </div>
        </div>
      </section>

      {/* 2 & 3. Four Capabilities */}
      <section className="border-t border-current/15 pt-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
          FOUR CORE CAPABILITIES
        </div>
        <h2 className="mt-2 font-sans text-3xl font-semibold">
          Traceable, reviewable sustainability & risk systems
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "ESG Reporting Intelligence & Disclosure Workflows",
              body: "Structured collection, validation, and internal sign-off workflows replacing ad-hoc spreadsheets.",
            },
            {
              title: "Carbon Accounting & Decarbonisation Modelling",
              body: "Activity-data baselines linked to operational reduction levers and scenario tracking.",
            },
            {
              title: "Supply-Chain Risk & Human-Rights Due Diligence",
              body: "Continuous supplier tier mapping, screening workflows, and documented remediation trails.",
            },
            {
              title: "Sustainability Analytics for Finance & Investment",
              body: "Decision-ready, source-linked sustainability data for capital allocation and stakeholder review.",
            },
          ].map((c) => (
            <div key={c.title} className="glass-panel rounded-2xl border border-current/15 p-6">
              <h3 className="font-sans text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm opacity-80">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Data Journey */}
      <section id="data-journey" className="border-t border-current/15 pt-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
          GOVERNED DATA JOURNEY
        </div>
        <h2 className="mt-2 font-sans text-3xl font-semibold">
          Lineage, access control, versioning, and evidence retention
        </h2>
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {DATA_JOURNEY.map((step) => (
            <li
              key={step}
              className="border border-current/15 bg-[var(--c-surface-card)] p-4 font-mono text-xs"
            >
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Before / After */}
      <section className="border-t border-current/15 pt-16">
        <BeforeAfterWorkflow
          title="FROM ESG SPREADSHEETS TO AUDIT-READY INTELLIGENCE"
          before={[
            "Annual sustainability data collected via disconnected emails",
            "Missing source evidence and unclear version history",
            "Reactive supplier due-diligence questionnaires",
          ]}
          intervention="Governed intake, automated validation checks, and role-based review before disclosure."
          after={[
            "Single traceable source of truth with version history",
            "Evidence retained alongside every reported metric",
            "Continuous supplier risk & remediation tracking",
          ]}
          measure="Data completeness, audit-prep time & review cycle speed"
        />
      </section>

      {/* 6 & 7. Proof & Required Trust Note */}
      <section className="grid gap-10 border-t border-current/15 pt-16 lg:grid-cols-12">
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
        <div className="border border-[#D4A047]/40 bg-[#D4A047]/10 p-6 lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
            IMPORTANT ADVISORY & GOVERNANCE NOTICE
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            DiginexAI supports data, workflow, and intelligence systems used in
            sustainability and compliance programmes. Regulatory interpretation,
            assurance, and investment decisions require the appropriate qualified
            advisers and internal governance—this platform does not constitute
            legal, assurance, or investment advice.
          </p>
        </div>
      </section>

      {/* 8. CTA */}
      <section className="glass-panel flex flex-col justify-between gap-6 rounded-3xl border border-current/15 p-8 sm:p-12 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-sans text-2xl font-semibold sm:text-3xl">
            Discuss your ESG & RegTech intelligence requirements
          </h2>
          <p className="mt-2 max-w-xl text-sm opacity-80">
            Structure reporting workflows, carbon baselines, or supplier risk
            visibility with governed data lineage.
          </p>
        </div>
        <Link
          href="/assessment?challenge=esg-reporting"
          className="chamfer shrink-0 bg-[#D4A047] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#071827] hover:bg-[#D8A45B]"
        >
          Discuss ESG intelligence ↗
        </Link>
      </section>
    </div>
  );
}
