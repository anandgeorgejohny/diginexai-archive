import Link from "next/link";
import { CASE_STUDIES } from "@/lib/diginex-data";

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-[1680px] space-y-12 px-4 pb-24 pt-12 sm:px-8">
      <section className="max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4A047]">
          EVIDENCE & ENGAGEMENT PATTERNS
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Case Studies
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-80">
          We publish client outcomes only when client permission, baseline
          evidence, and accuracy review are approved. Items below marked{" "}
          <strong>Illustrative</strong> demonstrate our delivery architecture
          without fabricating client metrics.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.slug}
            className="glass-panel flex flex-col justify-between rounded-2xl border border-current/15 p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#AD8AFF]">{cs.engine}</span>
                <span className="border border-[#D4A047]/40 px-2 py-0.5 text-[#D4A047]">
                  {cs.publishStatus}
                </span>
              </div>
              <h2 className="mt-3 font-sans text-2xl font-semibold">
                {cs.title}
              </h2>
              <p className="mt-3 text-sm opacity-80">{cs.problem}</p>
              <ul className="mt-4 space-y-1.5 border-t border-current/10 pt-4 text-sm opacity-85">
                {cs.scope.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border-t border-current/10 pt-4 text-sm">
              <strong>Outcome pattern:</strong> {cs.outcome}
            </div>
          </article>
        ))}
      </div>

      <div>
        <Link
          href="/assessment"
          className="chamfer inline-flex items-center gap-2 bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
        >
          Start a Strategic Assessment ↗
        </Link>
      </div>
    </div>
  );
}
