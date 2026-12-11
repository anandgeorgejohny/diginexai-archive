import Link from "next/link";
import { INDUSTRY_PLAYBOOKS } from "@/lib/diginex-data";

export default function IndustriesPage() {
  return (
    <div className="mx-auto max-w-[1680px] space-y-12 px-4 pb-24 pt-12 sm:px-8">
      <section className="max-w-3xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          SECTOR PLAYBOOKS
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Industry Playbooks
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-80">
          How DiginexAI combines Growth, Build, and Trust interventions for
          specific operational environments.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {INDUSTRY_PLAYBOOKS.map((pb) => (
          <article
            key={pb.slug}
            className="glass-panel rounded-2xl border border-current/15 p-6 sm:p-8"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A047]">
              PLAYBOOK // {pb.sector.toUpperCase()}
            </div>
            <h2 className="mt-2 font-sans text-2xl font-semibold">
              {pb.sector}
            </h2>
            <p className="mt-2 text-sm opacity-80">{pb.context}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF6B6B]">
                  COMMON BOTTLENECKS
                </div>
                <ul className="mt-2 space-y-1.5 text-sm opacity-85">
                  {pb.bottlenecks.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#36D399]">
                  RECOMMENDED INTERVENTIONS
                </div>
                <ul className="mt-2 space-y-1.5 text-sm opacity-85">
                  {pb.recommendedInterventions.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-current/10 pt-4 font-mono text-[11px] opacity-75">
              KPIs: {pb.kpis.join(" · ")}
            </div>
          </article>
        ))}
      </div>

      <div>
        <Link
          href="/assessment"
          className="chamfer inline-flex items-center gap-2 bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
        >
          Start a Sector Assessment ↗
        </Link>
      </div>
    </div>
  );
}
