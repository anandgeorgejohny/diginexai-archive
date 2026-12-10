"use client";

import dynamic from "next/dynamic";

const DigiNexAttractStage3D = dynamic(
  () =>
    import("./DigiNexAttractStage3D").then((mod) => mod.DigiNexAttractStage3D),
  {
    ssr: false,
    loading: () => (
      <section
        aria-label="Loading DigiNexAI 3D stage"
        className="flex min-h-[85vh] w-full items-center justify-center bg-[#071827] px-6 text-[#94A3B8]"
      >
        <div className="rounded-xl border border-slate-400/20 bg-[#090D16]/80 px-5 py-3 font-mono text-xs uppercase tracking-widest text-[#D4A047]">
          Initializing Autonomous 3D Core...
        </div>
      </section>
    ),
  }
);

export function AttractStageClient() {
  return <DigiNexAttractStage3D />;
}
