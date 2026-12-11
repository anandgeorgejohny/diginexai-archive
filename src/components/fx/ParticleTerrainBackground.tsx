"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useOS } from "@/components/os/OSProvider";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uThemeProgress;
  uniform vec2 uPointer;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aEmber;
  attribute float aSeed;

  varying float vElevation;
  varying float vXNorm;
  varying float vDepth;
  varying float vPointerProx;
  varying float vEmber;

  // Compact 3D Simplex Noise
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;

    // Multi-layered 3D Simplex noise terrain
    float n1 = snoise(vec3(pos.x * 0.14 + uTime * 0.08, pos.z * 0.14 - uTime * 0.06, uTime * 0.04));
    float n2 = snoise(vec3(pos.x * 0.32 - uTime * 0.05, pos.z * 0.32, uTime * 0.07)) * 0.45;
    float terrain = (n1 + n2) * 1.45;

    // Cursor harmonic ripple & gentle elevation swell
    vec2 pointerWorld = vec2(uPointer.x * 11.0, -uPointer.y * 7.0);
    float dist = length(pos.xz - pointerWorld);
    float swell = exp(-dist * 0.32) * (1.15 + 0.35 * sin(dist * 2.2 - uTime * 3.2));

    float elevation = terrain + swell;
    if (aEmber > 0.5) {
      elevation += 1.4 + sin(uTime * 0.9 + aSeed * 12.0) * 0.65;
    }

    pos.y += elevation;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    // Shallow DOF bokeh: mid-ground crisp (~12-18), near/far softer & slightly larger
    float dofBlur = abs(depth - 14.5) * 0.08;
    float baseSize = (aScale * (1.0 + dofBlur * 1.4)) * uPixelRatio;
    gl_PointSize = clamp(baseSize * (16.0 / max(depth, 1.0)), 1.0, 14.0);

    vElevation = elevation;
    vXNorm = clamp((pos.x + 14.0) / 28.0, 0.0, 1.0);
    vDepth = dofBlur;
    vPointerProx = exp(-dist * 0.28);
    vEmber = aEmber;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uThemeProgress;
  uniform float uOpacity;

  varying float vElevation;
  varying float vXNorm;
  varying float vDepth;
  varying float vPointerProx;
  varying float vEmber;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    // Soften circle edge with DOF blur
    float softness = mix(0.28, 0.48, clamp(vDepth, 0.0, 1.0));
    float alpha = 1.0 - smoothstep(0.5 - softness, 0.5, d);

    // Dark Mode Palette: magenta/violet -> cyan/cobalt + amber-gold ridges
    vec3 darkLeft = mix(vec3(0.851, 0.275, 0.937), vec3(0.494, 0.133, 0.808), 0.4);
    vec3 darkRight = mix(vec3(0.055, 0.647, 0.914), vec3(0.114, 0.306, 0.847), 0.35);
    vec3 darkBase = mix(darkLeft, darkRight, vXNorm);
    vec3 darkRidge = vec3(0.961, 0.620, 0.043); // #f59e0b
    float ridgeMix = smoothstep(0.55, 1.85, vElevation);
    vec3 darkColor = mix(darkBase, darkRidge, ridgeMix * 0.72);

    // Light Mode Palette: deep indigo/plum -> slate-cobalt + burnished bronze ridges
    vec3 lightLeft = vec3(0.345, 0.110, 0.529);  // #581c87
    vec3 lightRight = vec3(0.118, 0.251, 0.686); // #1e40af
    vec3 lightBase = mix(lightLeft, lightRight, vXNorm);
    vec3 lightRidge = vec3(0.706, 0.325, 0.035); // #b45309
    vec3 lightColor = mix(lightBase, lightRidge, ridgeMix * 0.75);

    vec3 color = mix(darkColor, lightColor, uThemeProgress);

    // Boost brightness & warmth slightly near pointer
    color = mix(color, mix(vec3(1.0), lightRidge, uThemeProgress), vPointerProx * 0.38);

    float finalAlpha = alpha * uOpacity * (0.55 + 0.45 * smoothstep(-1.0, 1.8, vElevation));
    if (vEmber > 0.5) {
      finalAlpha *= 0.85;
    }

    gl_FragColor = vec4(color, finalAlpha);
  }
`;

export function ParticleTerrainBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDarkTheme } = useOS();
  const targetThemeRef = useRef(isDarkTheme ? 0.0 : 1.0);

  useEffect(() => {
    targetThemeRef.current = isDarkTheme ? 0.0 : 1.0;
  }, [isDarkTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const darkBg = new THREE.Color("#030308");
    const lightBg = new THREE.Color("#F7F6F2");

    const scene = new THREE.Scene();
    let currentProgress = targetThemeRef.current;
    scene.background = darkBg.clone().lerp(lightBg, currentProgress);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.set(0, 5.4, 13.5);
    camera.lookAt(0, -0.4, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 52,000+ grid micro-particles + 1,800 sparse floating embers
    const cols = 260;
    const rows = 200;
    const gridCount = cols * rows; // 52,000
    const emberCount = 1800;
    const totalCount = gridCount + emberCount;

    const positions = new Float32Array(totalCount * 3);
    const scales = new Float32Array(totalCount);
    const embers = new Float32Array(totalCount);
    const seeds = new Float32Array(totalCount);

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / cols - 0.5) * 28;
        const z = (r / rows - 0.5) * 24;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;
        scales[idx] = 1.4 + ((idx * 17) % 10) * 0.12;
        embers[idx] = 0;
        seeds[idx] = ((idx * 31) % 100) / 100;
        idx++;
      }
    }

    for (let e = 0; e < emberCount; e++) {
      positions[idx * 3] = (Math.random() - 0.5) * 26;
      positions[idx * 3 + 1] = 0.6 + Math.random() * 2.2;
      positions[idx * 3 + 2] = (Math.random() - 0.5) * 22;
      scales[idx] = 2.0 + Math.random() * 1.8;
      embers[idx] = 1;
      seeds[idx] = Math.random();
      idx++;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aEmber", new THREE.BufferAttribute(embers, 1));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending:
        currentProgress < 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uThemeProgress: { value: currentProgress },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPixelRatio: { value: dpr },
        // Low opacity so foreground content stays 100% legible and undisturbed
        uOpacity: { value: currentProgress < 0.5 ? 0.36 : 0.28 },
      },
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Smooth spring-damped pointer tracking
    const targetPointer = new THREE.Vector2(0, 0);
    const currentPointer = new THREE.Vector2(0, 0);

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      targetPointer.y = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      material.uniforms.uPixelRatio.value = nextDpr;
    };

    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    let raf = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        elapsed += dt;
      }

      // Smooth ~800ms ease-in-out uniform lerping for theme transition
      const target = targetThemeRef.current;
      const diff = target - currentProgress;
      if (Math.abs(diff) > 0.001) {
        currentProgress += diff * Math.min(1, dt * 4.5);
      } else {
        currentProgress = target;
      }

      const nextBlending =
        currentProgress < 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending;
      if (material.blending !== nextBlending) {
        material.blending = nextBlending;
        material.needsUpdate = true;
      }

      scene.background = darkBg.clone().lerp(lightBg, currentProgress);
      material.uniforms.uThemeProgress.value = currentProgress;
      material.uniforms.uOpacity.value =
        0.36 * (1 - currentProgress) + 0.28 * currentProgress;

      // Spring-damped pointer
      currentPointer.lerp(targetPointer, Math.min(1, dt * 6.0));
      material.uniforms.uPointer.value.copy(currentPointer);
      material.uniforms.uTime.value = elapsed;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      resizeObs.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
