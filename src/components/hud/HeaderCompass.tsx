"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const BASE_COORDS: Record<string, number> = {
  "/": 349896.00207,
  "/vision": 325000.49999,
  "/ecosystem": 412040.1842,
  "/archive": 987000.09001,
  "/deploy": 510290.7741,
};

export function HeaderCompass() {
  const pathname = usePathname();
  const base = BASE_COORDS[pathname || "/"] ?? 349896.00207;
  const [coord, setCoord] = useState(base);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    setCoord(base);
    const onScroll = () => {
      const y = window.scrollY;
      setCoord(base + y * 1.248);
      setOffset((y * 0.08) % 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [base]);

  return (
    <div
      aria-hidden="true"
      className="hidden flex-col items-center gap-1 md:flex"
    >
      <div className="relative h-3 w-48 overflow-hidden border-b border-current/20">
        <div
          className="flex h-full items-end gap-2 transition-transform duration-75"
          style={{ transform: `translateX(${-offset}px)` }}
        >
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className={`block w-px bg-current ${
                i % 4 === 0 ? "h-2.5 opacity-60" : "h-1.5 opacity-25"
              }`}
            />
          ))}
        </div>
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 bg-[#AD8AFF]" />
      </div>
      <span className="font-mono text-[10px] tracking-[0.2em] opacity-60">
        {coord.toFixed(5)}
      </span>
    </div>
  );
}
