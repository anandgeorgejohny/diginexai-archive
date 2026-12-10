"use client";

import React, { useEffect, useRef, useState } from "react";

const GLYPHS = "⠁⠃⠇⠏⠟⠿ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/";

interface TextScrambleProps {
  text: string;
  className?: string;
  as?: "span" | "div" | "h1" | "h2" | "h3" | "p";
  speedMs?: number;
  triggerOnView?: boolean;
}

export function TextScramble({
  text,
  className = "",
  as: Tag = "span",
  speedMs = 24,
  triggerOnView = true,
}: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLElement | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let timer: ReturnType<typeof setInterval> | null = null;

    const runScramble = () => {
      if (hasRun.current) return;
      hasRun.current = true;
      let frame = 0;
      const totalFrames = Math.max(14, text.length * 2);

      timer = setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const lockedCount = Math.floor(progress * text.length);

        const next = text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < lockedCount) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");

        setDisplay(next);
        if (frame >= totalFrames) {
          if (timer) clearInterval(timer);
          setDisplay(text);
        }
      }, speedMs);
    };

    if (!triggerOnView) {
      runScramble();
      return () => {
        if (timer) clearInterval(timer);
      };
    }

    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runScramble();
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(node);

    return () => {
      obs.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [text, speedMs, triggerOnView]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {display}
    </Tag>
  );
}
