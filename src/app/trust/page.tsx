import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

export default function TrustPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 pb-24 pt-12 sm:px-8">
      <section>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#36D399]">
          TRUST, PRIVACY & GOVERNANCE
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-5xl">
          Governance built into every workflow
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-85">
          Every DiginexAI engagement is structured around data minimisation,
          least-privilege access, explicit human approval checkpoints, and
          traceable audit events.
        </p>
        <div
          className="mt-8 overflow-hidden rounded-2xl border border-current/15 bg-cover bg-center p-4"
          style={{
            backgroundImage: `url(${assetPath("/media/BGREF.png")})`,
          }}
        >
          <video
            src={assetPath("/videos/logo-glow-loop.mp4")}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="DiginexAI glowing logo loop"
            className="mx-auto h-52 w-full object-contain"
          />
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {[
          {
            t: "Data Minimisation & Public Forms",
            d: "Our public enquiry and assessment forms collect only the context needed to scope an initial conversation. Do not submit regulated or confidential source files through public forms.",
          },
          {
            t: "Human Override & Approval Gates",
            d: "Workflows requiring risk acceptance, external disclosure, or financial commitment pause for explicit human sign-off.",
          },
          {
            t: "ESG & Regulatory Boundaries",
            d: "DiginexAI supports data, workflow, and intelligence systems. Regulatory interpretation, assurance, and investment decisions require qualified advisers.",
          },
          {
            t: "Accessibility & Consent",
            d: "We target WCAG 2.2 AA accessibility and keep privacy acknowledgements separate from optional marketing consent.",
          },
        ].map((item) => (
          <div key={item.t} className="glass-panel rounded-2xl border border-current/15 p-6">
            <h2 className="font-sans text-lg font-semibold">{item.t}</h2>
            <p className="mt-2 text-sm leading-relaxed opacity-80">{item.d}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/privacy" className="font-mono text-xs uppercase tracking-[0.16em] underline">
          Privacy Policy
        </Link>
        <Link href="/terms" className="font-mono text-xs uppercase tracking-[0.16em] underline">
          Terms of Service
        </Link>
        <Link href="/accessibility" className="font-mono text-xs uppercase tracking-[0.16em] underline">
          Accessibility Statement
        </Link>
      </div>
    </div>
  );
}
