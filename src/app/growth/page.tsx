import Link from "next/link";
import { BeforeAfterWorkflow } from "@/components/commerce/BeforeAfterWorkflow";
import { CASE_STUDIES } from "@/lib/diginex-data";
import { assetPath } from "@/lib/asset-path";

export default function GrowthPage() {
  const proof = CASE_STUDIES.filter((c) => c.engineSlug === "growth");

  return (
    <div className="mx-auto max-w-[1680px] space-y-20 px-4 pb-24 pt-12 sm:px-8">
      {/* 1. Hero with subtle low-opacity background image */}
      <section className="relative overflow-hidden rounded-3xl border border-current/10 px-6 py-12 sm:px-10 sm:py-16">
        <img
          src={assetPath("/media/image-gen-5(3).png")}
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
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
            01 / GROWTH ENGINE · AI-POWERED DIGITAL MARKETING & GROWTH
          </div>
          <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Build demand systems that are easier to find, easier to trust, and
            easier to measure.
          </h1>
          <p className="mt-6 text-base leading-relaxed opacity-85 sm:text-lg">
            Your brand does not need more disconnected campaigns. It needs a
            growth system where positioning, website experience, search
            visibility, paid acquisition, content, and attribution reinforce one
            another. DiginexAI combines human brand judgment with AI-assisted
            execution to help businesses move from digital noise to measurable
            momentum.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/assessment?challenge=qualified-demand"
              className="chamfer bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
            >
              Start a growth assessment ↗
            </Link>
            <Link
              href="/case-studies"
              className="chamfer border border-current/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
            >
              View relevant proof
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Operational Problem */}
      <section className="border-t border-current/15 pt-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6B6B]">
          THE OPERATIONAL PROBLEM
        </div>
        <h2 className="mt-2 font-sans text-3xl font-semibold">
          Why fragmented marketing loses qualified demand
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Fragmented brand", d: "Messaging shifts across landing pages, ads, and sales decks." },
            { t: "Weak search visibility", d: "Search engines and AI answer engines cannot parse your core offer." },
            { t: "Paid media waste", d: "Campaigns drive clicks to generic pages with no qualification path." },
            { t: "Unclear attribution", d: "Leaders cannot trace which channels produce real pipeline." },
          ].map((p) => (
            <div key={p.t} className="border border-current/15 bg-[var(--c-surface-card)] p-6">
              <h3 className="font-sans text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm opacity-75">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What DiginexAI Builds */}
      <section id="search-visibility" className="border-t border-current/15 pt-16">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
          WHAT DIGINEXAI BUILDS
        </div>
        <h2 className="mt-2 font-sans text-3xl font-semibold">
          Four connected growth modules
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Brand & Digital Experience",
              body: "Clear positioning, conversion-focused web architecture, and consistent messaging across every buyer touchpoint.",
            },
            {
              title: "Search Visibility (SEO, AEO & GEO)",
              body: "Technical search hygiene, structured schema, and answer-first research so search and AI systems understand your authority—without claiming control over third-party AI outputs.",
            },
            {
              title: "Demand Generation & Content Systems",
              body: "Editorial workflows, paid acquisition alignment, and conversion paths tailored to buyer intent.",
            },
            {
              title: "Revenue Attribution & Telemetry",
              body: "Shared definitions linking qualified leads, conversion velocity, CAC/ROAS, and pipeline outcomes.",
            },
          ].map((m) => (
            <div key={m.title} className="glass-panel rounded-2xl border border-current/15 p-6">
              <h3 className="font-sans text-xl font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-80">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Before / After Workflow */}
      <section id="workflow" className="border-t border-current/15 pt-16">
        <BeforeAfterWorkflow
          title="FROM FRAGMENTED MARKETING TO CONNECTED GROWTH"
          before={[
            "Brand message changes across channels",
            "Website traffic does not convert",
            "SEO, ads, and content operate separately",
            "Reporting is delayed or unclear",
          ]}
          intervention="DiginexAI aligns positioning, technical search (SEO/AEO/GEO), paid media, and CRM attribution into one governed demand journey."
          after={[
            "One defined brand and conversion narrative",
            "Search, AEO, GEO, paid media, and content work together",
            "Every campaign routes into a measurable journey",
            "Leaders can see where demand is created and lost",
          ]}
          measure="Qualified leads, conversion rate, CAC/ROAS & median response velocity"
        />
      </section>

      {/* 5 & 6. Deliverables & Proof */}
      <section className="grid gap-10 border-t border-current/15 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
            HOW WE MEASURE PROGRESS
          </div>
          <h2 className="mt-2 font-sans text-2xl font-semibold">
            Clear definitions over fixed promises
          </h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            We track qualified leads, conversion rate, CAC/ROAS, first-response
            velocity, and organic visibility baselines—defining every metric
            with your team before launch rather than promising fabricated results.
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

      {/* 7 & 8. Governance & CTA */}
      <section className="glass-panel flex flex-col justify-between gap-6 rounded-3xl border border-current/15 p-8 sm:p-12 lg:flex-row lg:items-center">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#AD8AFF]">
            GOVERNANCE & NEXT STEP
          </div>
          <h2 className="mt-2 font-sans text-2xl font-semibold sm:text-3xl">
            Request a Growth Diagnostic
          </h2>
          <p className="mt-2 max-w-xl text-sm opacity-80">
            Consent-aware analytics, verified claims review, and a clear baseline
            audit of your search, conversion, and attribution pipeline.
          </p>
        </div>
        <Link
          href="/assessment?challenge=qualified-demand"
          className="chamfer shrink-0 bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
        >
          Start a growth assessment ↗
        </Link>
      </section>
    </div>
  );
}
