"use client";

import React from "react";

export function CornerBrackets({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-current opacity-45" />
      <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-current opacity-45" />
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-current opacity-45" />
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-current opacity-45" />
    </div>
  );
}

export function LensSemicircles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      <div
        className="absolute -left-[28vw] top-1/2 h-[72vh] w-[56vw] -translate-y-1/2 rounded-full border border-current opacity-[0.09]"
        style={{ maskImage: "linear-gradient(to right, transparent, black 70%)" }}
      />
      <div
        className="absolute -right-[28vw] top-1/2 h-[72vh] w-[56vw] -translate-y-1/2 rounded-full border border-current opacity-[0.09]"
        style={{ maskImage: "linear-gradient(to left, transparent, black 70%)" }}
      />
    </div>
  );
}
