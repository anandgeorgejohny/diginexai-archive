# DiginexAI — Continuance Archive Architecture (`BLUEPRINT.md`)

> Reverse-engineered from `https://continuance.ai/` and reimagined for **DiginexAI** ("Six specialized AI platforms — one operating mind").

---

## 1. Design System & Tokens

### Color Polarity
- **Clinical Lab Mode (Light)** — used on `/` (Portal) and `/archive` (`Archive_09`):
  - Background Primary: `#F4F4F4` (`--c-bg-primary`)
  - Ink Primary: `#343849` (`--c-brand-primary`)
  - Accent Secondary (Lavender/Violet): `#AD8AFF` (`--c-brand-secondary`)
  - Accent Alert (Amber): `#FF9900` (`--c-orange`)
  - Surface / Loader: `#E4E5E8` / `#C8C8CA`
  - Glass Card: `rgba(52, 56, 73, 0.04)` with `backdrop-filter: blur(12px)` and `1px solid rgba(52, 56, 73, 0.14)`
- **Obsidian Cinematic Mode (Dark)** — used on `/vision`, `/ecosystem`, `/deploy`:
  - Background Primary: `#000000` (`--c-bg-secondary`) / `#0C0C0C` (`--c-bg-dark`)
  - Ink Primary: `#FFFFFF` (`--c-bg-tertiary`)
  - Accent Secondary: `#AD8AFF`
  - Glass Card: `rgba(255, 255, 255, 0.04)` with `1px solid rgba(255, 255, 255, 0.14)`

### Typography
- **Display**: `Space Grotesk` (geometric sans-serif, tight tracking `-0.04em` to `-0.06em`, `clamp(3.125rem, 12vw, 15.625rem)`).
- **HUD / Monospace**: `Roboto Mono` (variable `100..700`, uppercase HUD telemetry, `0.625rem`–`0.875rem`, `letter-spacing: 0.12em`–`0.24em`).

---

## 2. State Machine

### Global OS State (`OSProvider`)
1. **`BOOTING`**:
   - Triggered on initial session load (`sessionStorage` check so intra-app navigation doesn't re-lock, with a manual "REBOOT OS" trigger in the drawer).
   - Displays `BootOverlay` with `LOADING<<<<< 00..99 25 LEARNING`, flicker keyframes, and progress bar easing (`cubic-bezier(0.06, 0, 0, 1)`).
   - Transitions to `READY` after `1.6s` (or immediately on click/skip).
2. **`READY` (Active Route Chapters)**:
   - `/` — **Portal**: 3D Three.js DiginexAI Core + `LiquidBg` + `Folders` (`ANALYSIS`, `LEARNING`, `MEMORIES`) + oversized looping marquee.
   - `/vision` (`Section A/1`) — **Editorial Thesis**: 4-chapter scrollytelling, 6 interactive perspective cards, 8 architectural questions (`LOG 567 G _`).
   - `/ecosystem` (`Section B/2`) — **Platform Dossier**: Interactive 6-platform browser (`OneStudio`, `Shield`, `Assist`, `Flow`, `Ethera`, `Synapse`) with live telemetry & capabilities.
   - `/deploy` — **Conversion Portal**: 3D Core on obsidian pedestal + `SCHEDULE DEMO` / `START TRIAL`.
   - `/archive` (`Archive_09 / Memories`) — **Interactive OS & Biometric Camera Terminal**.

### `/archive` Sub-State Machine
1. **`LOCKED` (Passkey Gate)**:
   - 6-character OTP input (`LOG 987 ZX _`) inside a circular reticle.
   - Valid passkeys: `MEMORY` or `FUSION` (auto-fill clue badge provided in the floating Dr. Marcus Reeves / Diginex Onboarding notification).
2. **`UNLOCKED` (4-Stage Dossier)**:
   - `STAGE 1`: Neural Init (`COMPLETED`)
   - `STAGE 2`: Biometric Calibration (`IN PROGRESS` — clicking `PROCEED` transitions to `CAMERA_PROMPT`)
   - `STAGE 3`: Memory Foundation (`PENDING`)
   - `STAGE 4`: Ecosystem Sync (`PENDING`)
3. **`CAMERA_PROMPT` -> `CAMERA_ACTIVE` | `CAMERA_FALLBACK`**:
   - Calls `navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } } })`.
   - On grant: streams locally to a hidden `<video>` and renders real-time stylized frames onto `<canvas>` (`CAMERA_ACTIVE`, zero server uploads).
   - On deny / unavailable hardware: smoothly transitions to `CAMERA_FALLBACK`, rendering a procedural neural-mesh + scanning telemetry canvas animation.

---

## 3. Canvas / Shader Pipeline

1. **`CoreSceneCanvas` (Three.js WebGL)**:
   - Procedural icosahedral/octahedral "Diginex Core" + orbiting neural rings + wireframe lattice, shaded with custom `MeshPhysicalMaterial` / emissive `#AD8AFF` rim lighting.
   - Responds smoothly to pointer parallax (`lerp` damping) and switches material polarity between Light Lab (`#343849` brushed titanium + `#AD8AFF` core) and Dark Obsidian (`#121218` + `#FFFFFF` wireframe).
2. **`LiquidBg` (2D Canvas)**:
   - Low-resolution (`480x270` upscaled with CSS) organic simplex-like sine-wave gradient field creating subtle atmospheric drift without taxing the GPU.
3. **`GlitchOverlay` (2D Canvas)**:
   - Periodic micro-scanline bursts and horizontal slice displacements triggered on route transitions or HUD alerts.
4. **`WebcamTerminal` (2D Canvas Pixel Pipeline)**:
   - Reads `video` frames onto an offscreen/downsampled buffer (`160x120` or `120x90`), computes luminance `L = 0.299R + 0.587G + 0.114B`, and applies one of three real-time modes:
     - `DITHER`: 4x4 Bayer ordered dithering mapped to `#343849` / `#AD8AFF` / `#F4F4F4`.
     - `BRAILLE`: Maps 2x4 pixel blocks or luminance buckets to Unicode Braille/ASCII glyphs (`⠀ ⠂ ⠆ ⠖ ⠶ ⠷ ⠿`) in `#AD8AFF` and `#FFFFFF`.
     - `HUD`: High-contrast monochrome feed with `#AD8AFF` edge-detection tint, animated horizontal scanline, and corner tracking reticles.

---

## 4. Kinetic Typography & Micro-Interactions

- **`TextScramble`**: IntersectionObserver + mount-triggered decoder cycling characters through Braille (`⠁⠃⠇⠏⠟⠿`) and uppercase glyphs (`A-Z0-9`) before locking into the target string.
- **`HeaderCompass`**: Fixed top-center tick ruler whose horizontal offset and decimal coordinate (`349896.00207` + scroll delta) update via `requestAnimationFrame` on scroll.
- **`ChamferButton`**: `clip-path: polygon(...)` chamfered geometry with sweeping fill (`scaleX`) and SVG perimeter stroke animation on hover.
- **`AudioEngine`**: Web Audio API procedural ambient drone (filtered pink noise + subtle harmonic sine chord) + live `<canvas>` equalizer bars toggled by `MUTE`/`UNMUTE`.
