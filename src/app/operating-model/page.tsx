import Link from "next/link";
import { CapabilityLayerMap } from "@/components/commerce/CapabilityLayerMap";
import { OPERATING_MODEL_LAYERS } from "@/lib/diginex-data";
import { assetPath } from "@/lib/asset-path";

export default function OperatingModelPage() {
  return (
    <div className="mx-auto max-w-[1680px] space-y-16 px-4 pb-24 pt-12 sm:px-8">
      <section className="max-w-4xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          THE DIGINEXAI OPERATING MODEL
        </div>
        <h1 className="mt-4 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
          One connected operating model. Six capability layers.
        </h1>
        <p className="mt-6 text-base leading-relaxed opacity-80 sm:text-lg">
          DiginexAI combines these layers differently for each engagement. The
          result is not more off-the-shelf software—it is a clearer system for
          creating, deciding, automating, and governing work across our Growth,
          Build, and Trust engines.
        </p>
      </section>

      <div className="overflow-hidden rounded-2xl border border-current/15">
        <video
          src={assetPath("/videos/Video chip_loop-LIKE INTRO - 40S.mp4")}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="DiginexAI connected architecture loop"
          className="max-h-[380px] w-full object-cover"
        />
      </div>

      <CapabilityLayerMap />

      {/* Accessible stacked reference table/cards */}
      <section className="border-t border-current/15 pt-14">
        <h2 className="font-sans text-2xl font-semibold">
          Complete Capability Layer Reference
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OPERATING_MODEL_LAYERS.map((layer) => (
            <div
              key={layer.slug}
              className="border border-current/15 bg-[var(--c-surface-card)] p-5"
            >
              <div
                className="font-mono text-[11px] uppercase tracking-[0.2em]"
                style={{ color: layer.accent }}
              >
                {layer.title}
              </div>
              <h3 className="mt-1 font-sans text-lg font-semibold">
                {layer.commercialMeaning}
              </h3>
              <p className="mt-2 text-sm opacity-75">{layer.role}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/assessment"
            className="chamfer inline-flex items-center gap-2 bg-[#AD8AFF] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
          >
            Start a Strategic Assessment ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
