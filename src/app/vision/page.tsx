import Link from "next/link";
import { SYNERGY_FLOW } from "@/lib/diginex-data";
import { assetPath } from "@/lib/asset-path";

export default function VisionPage() {
  return (
    <div className="mx-auto max-w-[1680px] space-y-16 px-4 pb-24 pt-12 sm:px-8">
      <section className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
            DIGINEXAI VISION & BRAND MODEL
          </div>
          <h1 className="mt-3 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
            Grow the front end. Automate the core. Govern the outcome.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
            DiginexAI helps organisations grow the front end, automate the
            operational core, and govern critical decisions through connected
            AI-powered systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/assessment"
              className="chamfer bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
            >
              Start a Strategic Assessment ↗
            </Link>
            <Link
              href="/operating-model"
              className="chamfer border border-current/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
            >
              Explore Operating Model
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center lg:col-span-4">
          <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#0C0C0C] shadow-[0_0_40px_rgba(173,138,255,0.2)]">
            <img
              src={assetPath("/media/skyline-planning.png")}
              alt="Global career planning by the skyline"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-3 rounded-full border border-[#AD8AFF]/60" />
            <span className="absolute bottom-3 bg-black/80 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.2em] text-[#AD8AFF]">
              DIGINEX // HORIZON
            </span>
          </div>
        </div>
      </section>

      <section className="border-t border-current/15 pt-14">
        <h2 className="font-sans text-2xl font-semibold sm:text-3xl">
          How value compounds across the three engines
        </h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {SYNERGY_FLOW.map((step, i) => (
            <li
              key={step}
              className="border border-current/15 bg-[var(--c-surface-card)] p-4"
            >
              <div className="font-mono text-[10px] text-[#AD8AFF]">
                STEP 0{i + 1}
              </div>
              <div className="mt-1.5 font-sans text-sm font-semibold">{step}</div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
