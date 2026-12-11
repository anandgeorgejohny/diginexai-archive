"use client";

import React, { useEffect, useRef, useState } from "react";

interface LazyVideoProps
  extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
}

export function LazyVideo({ src, className = "", ...rest }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (el.paused && el.readyState >= 2) {
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: "450px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const ensurePlay = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    }
  };

  return (
    <video
      ref={ref}
      src={shouldLoad ? src : undefined}
      autoPlay={shouldLoad}
      loop
      muted
      playsInline
      preload={shouldLoad ? "auto" : "none"}
      onCanPlay={ensurePlay}
      onLoadedData={ensurePlay}
      onEnded={() => {
        const el = ref.current;
        if (el) {
          el.currentTime = 0;
          el.play().catch(() => {});
        }
      }}
      className={className}
      {...rest}
    />
  );
}
