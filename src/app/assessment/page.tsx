import { AssessmentForm } from "@/components/commerce/AssessmentForm";

export default function AssessmentPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 pb-24 pt-12 sm:px-8">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#AD8AFF]">
          AI READINESS & BOTTLENECK DIAGNOSTIC
        </div>
        <h1 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-5xl">
          Start a Strategic Assessment
        </h1>
        <p className="mt-4 text-base leading-relaxed opacity-80">
          Answer four quick steps to identify whether your highest-leverage
          starting point is the Growth Engine, AI & Software Engineering, or ESG
          & RegTech Intelligence.
        </p>
      </div>

      <AssessmentForm />
    </div>
  );
}
