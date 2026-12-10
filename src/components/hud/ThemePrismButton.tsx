"use client";

import React from "react";
import { useOS } from "@/components/os/OSProvider";
import { Sun, Moon } from "lucide-react";

export function ThemePrismButton() {
  const { isDarkTheme, toggleThemeWithReveal } = useOS();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    toggleThemeWithReveal(x, y);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${isDarkTheme ? "Light" : "Dark"} mode`}
      className="chamfer group fixed right-4 top-20 z-40 flex items-center gap-2.5 border border-[#AD8AFF]/50 bg-[#0C0C0C]/85 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white shadow-[0_0_24px_rgba(173,138,255,0.28)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#AD8AFF] hover:shadow-[0_0_32px_rgba(173,138,255,0.5)] sm:right-8"
    >
      <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-[#AD8AFF]/60 bg-[#AD8AFF]/15">
        {isDarkTheme ? (
          <Sun className="h-3 w-3 text-[#FF9900] transition-transform duration-500 group-hover:rotate-90" />
        ) : (
          <Moon className="h-3 w-3 text-[#AD8AFF] transition-transform duration-500 group-hover:-rotate-12" />
        )}
      </span>
      <span>{isDarkTheme ? "LIGHT" : "DARK"}</span>
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#AD8AFF]" />
    </button>
  );
}
