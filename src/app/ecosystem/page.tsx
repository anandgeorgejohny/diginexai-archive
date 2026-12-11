import Link from "next/link";
import { ENGINES, OPERATING_MODEL_LAYERS } from "@/lib/diginex-data";
import { CapabilityLayerMap } from "@/components/commerce/CapabilityLayerMap";

export default function EcosystemPage() {
  return (
    <div className="mx-auto max-w-[1680px] space-y-16 px-4 pb-24 pt-12 sm:px-8">
      <section className="max-w-4xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          CONNECTED ARCHITECTURE
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Three execution engines. One shared operating model.
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-80 sm:text-lg">
          Explore our three commercial practices and the six capability layers
          that connect them.
        </p>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {ENGINES.map((eng) => (
          <Link
            key={eng.slug}
            href={eng.href}
            className="glass-panel rounded-2xl border border-current/15 p-6 transition hover:border-[#AD8AFF]"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: eng.accent }}>
              {eng.code}
            </div>
            <h2 className="mt-2 font-sans text-2xl font-semibold">{eng.title}</h2>
            <p className="mt-2 text-sm opacity-80">{eng.promise}</p>
            <div className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#AD8AFF]">
              {eng.ctaLabel} ↗
            </div>
          </Link>
        ))}
      </div>

      <section className="border-t border-current/15 pt-14">
        <h2 className="mb-6 font-sans text-3xl font-semibold">
          The DiginexAI Operating Model ({OPERATING_MODEL_LAYERS.length} Layers)
        </h2>
        <CapabilityLayerMap />
      </section>
    </div>
  );
}
