import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 pb-24 pt-12 sm:px-8">
      <section>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          ABOUT DIGINEXAI
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Human-led strategy. AI-amplified execution. Governed automation.
        </h1>
        <p className="mt-6 text-base leading-relaxed opacity-85 sm:text-lg">
          DiginexAI helps organisations grow the front end, automate the
          operational core, and govern critical decisions through connected
          AI-powered systems.
        </p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#1A1C26]/10 bg-white p-4">
          <video
            src={assetPath("/videos/ROBO_DRDOOM-WHITE_BG.mp4")}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="DiginexAI systems visual"
            className="max-h-[340px] w-full bg-white object-contain"
          />
        </div>
      </section>

      <section className="grid gap-6 border-t border-current/15 pt-10 sm:grid-cols-3">
        {[
          {
            t: "One Connected Delivery Model",
            d: "Instead of hiring separate agencies for marketing, custom software, and ESG governance, our three engines share one architecture.",
          },
          {
            t: "Evidence Over Hype",
            d: "We distinguish verified delivery outcomes from illustrative patterns and separate directional diagnostics from formal legal or assurance advice.",
          },
          {
            t: "Human Approval Gates",
            d: "Automation prepares, routes, and synthesises—while accountable human leaders retain sign-off on high-impact decisions.",
          },
        ].map((item) => (
          <div key={item.t} className="border border-current/15 bg-[var(--c-surface-card)] p-5">
            <h2 className="font-sans text-lg font-semibold">{item.t}</h2>
            <p className="mt-2 text-sm opacity-80">{item.d}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/operating-model"
          className="chamfer border border-current/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:border-current"
        >
          Explore Operating Model
        </Link>
        <Link
          href="/assessment"
          className="chamfer bg-[#AD8AFF] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black hover:opacity-90"
        >
          Start a Strategic Assessment ↗
        </Link>
      </div>
    </div>
  );
}
