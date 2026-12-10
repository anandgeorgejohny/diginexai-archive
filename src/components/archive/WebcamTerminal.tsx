"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Sparkles } from "lucide-react";

type FilterMode = "DITHER" | "BRAILLE" | "HUD";
type CamStatus = "IDLE" | "REQUESTING" | "LIVE" | "FALLBACK";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const BRAILLE_RAMP = [" ", "⠁", "⠃", "⠇", "⠏", "⠟", "⠿"];

export function WebcamTerminal({ onClose }: { onClose?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [status, setStatus] = useState<CamStatus>("IDLE");
  const [filterMode, setFilterMode] = useState<FilterMode>("DITHER");
  const [fps, setFps] = useState(60);
  const [frameMs, setFrameMs] = useState(16.6);
  const [errorNote, setErrorNote] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    setStatus("REQUESTING");
    setErrorNote(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("FALLBACK");
      setErrorNote("MEDIA_DEVICES UNAVAILABLE — RUNNING SYNTHETIC NEURAL STREAM");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setStatus("LIVE");
    } catch {
      setStatus("FALLBACK");
      setErrorNote("OPTICAL SENSOR DENIED/OFFLINE — PROCEDURAL FALLBACK ACTIVE");
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement("canvas");
    }
    const off = offscreenRef.current;
    const offCtx = off.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const W = 640;
    const H = 420;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    let lastTime = performance.now();
    let frameCounter = 0;
    let t = 0;

    const render = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      frameCounter += 1;
      t += 0.03;

      if (frameCounter % 15 === 0 && dt > 0) {
        setFrameMs(Number(dt.toFixed(1)));
        setFps(Math.min(60, Math.round(1000 / dt)));
      }

      const video = videoRef.current;
      const hasLiveVideo =
        status === "LIVE" && video && video.readyState >= 2;

      if (hasLiveVideo) {
        if (filterMode === "DITHER") {
          const dw = 160;
          const dh = 105;
          off.width = dw;
          off.height = dh;
          offCtx.drawImage(video, 0, 0, dw, dh);
          const img = offCtx.getImageData(0, 0, dw, dh);
          const data = img.data;

          const scaleX = W / dw;
          const scaleY = H / dh;
          ctx.fillStyle = "#16171F";
          ctx.fillRect(0, 0, W, H);

          for (let y = 0; y < dh; y++) {
            for (let x = 0; x < dw; x++) {
              const i = (y * dw + x) * 4;
              const lum =
                (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) /
                255;
              const threshold = (BAYER_4X4[y % 4][x % 4] + 0.5) / 16;
              if (lum > threshold) {
                ctx.fillStyle = lum > 0.72 ? "#F4F4F4" : "#AD8AFF";
                ctx.fillRect(x * scaleX, y * scaleY, scaleX, scaleY);
              }
            }
          }
        } else if (filterMode === "BRAILLE") {
          const cols = 80;
          const rows = 36;
          off.width = cols;
          off.height = rows;
          offCtx.drawImage(video, 0, 0, cols, rows);
          const data = offCtx.getImageData(0, 0, cols, rows).data;

          ctx.fillStyle = "#0C0C0C";
          ctx.fillRect(0, 0, W, H);
          ctx.font = "11px 'Roboto Mono', monospace";
          const cw = W / cols;
          const ch = H / rows;

          for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
              const i = (y * cols + x) * 4;
              const lum =
                (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) /
                255;
              const idx = Math.min(
                BRAILLE_RAMP.length - 1,
                Math.floor(lum * BRAILLE_RAMP.length)
              );
              ctx.fillStyle = lum > 0.65 ? "#FFFFFF" : "#AD8AFF";
              ctx.fillText(BRAILLE_RAMP[idx], x * cw, (y + 0.85) * ch);
            }
          }
        } else {
          // HUD mode
          ctx.drawImage(video, 0, 0, W, H);
          ctx.fillStyle = "rgba(52, 56, 73, 0.42)";
          ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = "rgba(173, 138, 255, 0.12)";
          for (let y = 0; y < H; y += 4) {
            ctx.fillRect(0, y, W, 1);
          }
        }
      } else {
        // Procedural Fallback Canvas Animation
        ctx.fillStyle = "#0C0C0C";
        ctx.fillRect(0, 0, W, H);

        // Perspective grid
        ctx.strokeStyle = "rgba(173, 138, 255, 0.16)";
        ctx.lineWidth = 1;
        for (let x = 0; x <= W; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, H);
          ctx.stroke();
        }
        for (let y = 0; y <= H; y += 32) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(W, y);
          ctx.stroke();
        }

        // Animated neural waveform & concentric reticle
        const cx = W / 2;
        const cy = H / 2;
        for (let r = 40; r <= 160; r += 40) {
          ctx.beginPath();
          ctx.strokeStyle =
            r === 120 ? "rgba(173, 138, 255, 0.65)" : "rgba(255, 255, 255, 0.18)";
          ctx.arc(cx, cy, r + Math.sin(t + r) * 6, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.strokeStyle = "#AD8AFF";
        ctx.lineWidth = 2;
        for (let x = 0; x < W; x += 4) {
          const y =
            cy +
            Math.sin(x * 0.02 + t * 2) * 34 +
            Math.cos(x * 0.05 - t * 1.4) * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Common HUD Overlay: Scanning line & center reticle
      const scanY = ((t * 60) % H);
      ctx.fillStyle = "rgba(173, 138, 255, 0.35)";
      ctx.fillRect(0, scanY, W, 2);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(W / 2 - 58, H / 2 - 58, 116, 116);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [status, filterMode]);

  return (
    <div className="chamfer border border-current/20 bg-[#0C0C0C] p-4 text-white sm:p-6">
      {/* Hidden video element for local stream */}
      <video ref={videoRef} playsInline muted className="hidden" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
          {status === "LIVE" ? (
            <Camera className="h-4 w-4 text-[#00D4AA]" />
          ) : (
            <CameraOff className="h-4 w-4 text-[#FF9900]" />
          )}
          <span>
            SYNAPSE OPTICAL TERMINAL //{" "}
            {status === "LIVE" ? "LOCAL STREAM ACTIVE" : "PROCEDURAL FALLBACK"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["DITHER", "BRAILLE", "HUD"] as FilterMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilterMode(mode)}
              className={`chamfer-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                filterMode === mode
                  ? "bg-[#AD8AFF] text-black"
                  : "border border-white/20 text-white/75 hover:border-white/50"
              }`}
            >
              {mode}
            </button>
          ))}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="chamfer-sm border border-white/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 hover:border-[#FF9900] hover:text-[#FF9900]"
            >
              EXIT STREAM
            </button>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden border border-white/15 bg-black">
        <canvas
          ref={canvasRef}
          className="aspect-[16/10] w-full object-cover"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
          <span>ZERO SERVER UPLOADS // CLIENT-SIDE BUFFER</span>
          <span>
            FRAME: {frameMs} MS, {fps} FPS
          </span>
        </div>
      </div>

      {errorNote && (
        <div className="mt-3 flex items-center justify-between gap-3 border border-[#FF9900]/30 bg-[#FF9900]/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF9900]">
          <span className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            {errorNote}
          </span>
          <button
            type="button"
            onClick={startCamera}
            className="underline hover:text-white"
          >
            RETRY SENSOR
          </button>
        </div>
      )}
    </div>
  );
}
