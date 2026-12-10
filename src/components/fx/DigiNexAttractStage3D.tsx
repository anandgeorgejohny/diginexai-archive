"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ModuleId, useAttractDirector } from "./useAttractDirector";

const MODULE_NOTES: Record<ModuleId, string> = {
  OneStudio: "Unified workspace & visual product orchestration",
  Shield: "Real-time policy verification & runtime guardrails",
  Assist: "Context-aware operational copilot & triage",
  Flow: "Deterministic multi-step workflow execution",
  Ethera: "Adaptive memory & cross-session context fabric",
  Synapse: "High-speed model & service routing bus",
};

const MODULES = Object.keys(MODULE_NOTES) as ModuleId[];

function matchPromptToModule(query: string): ModuleId {
  const q = query.toLowerCase();
  if (q.includes("secur") || q.includes("guard") || q.includes("threat") || q.includes("policy")) {
    return "Shield";
  }
  if (q.includes("doc") || q.includes("support") || q.includes("ticket") || q.includes("comply")) {
    return "Assist";
  }
  if (q.includes("auto") || q.includes("work") || q.includes("pipeline") || q.includes("queue")) {
    return "Flow";
  }
  if (q.includes("memory") || q.includes("reason") || q.includes("knowledge") || q.includes("context")) {
    return "Ethera";
  }
  if (q.includes("sensor") || q.includes("camera") || q.includes("route") || q.includes("bus")) {
    return "Synapse";
  }
  return "OneStudio";
}

export function DigiNexAttractStage3D() {
  const { snapshot, pointerRef, selectModule } = useAttractDirector({
    modules: MODULES,
    idleDelayMs: 6500,
    pulseIntervalMs: 4200,
  });

  const [promptInput, setPromptInput] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const snapshotRef = useRef(snapshot);
  snapshotRef.current = snapshot;

  const selectModuleRef = useRef(selectModule);
  selectModuleRef.current = selectModule;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#071827");
    scene.fog = new THREE.FogExp2("#071827", 0.032);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 11.5);
    const cameraLookTarget = new THREE.Vector3(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight("#94A3B8", 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#F8FAFC", 1.15);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const coreLight = new THREE.PointLight("#D4A047", 3.2, 18, 1.6);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Central Fusion Core
    const coreGeo = new THREE.IcosahedronGeometry(0.72, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: "#D4A047",
      emissive: "#B45309",
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.75,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    worldGroup.add(coreMesh);

    // Orbital ring guide
    const orbitRadius = 3.85;
    const ringGeo = new THREE.RingGeometry(
      orbitRadius - 0.015,
      orbitRadius + 0.015,
      96
    );
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#94A3B8",
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2;
    worldGroup.add(orbitRing);

    // Ambient 3D field particles
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 6.5 + ((i * 37) % 100) * 0.09;
      const theta = ((i * 137.5) * Math.PI) / 180;
      const y = (((i * 29) % 100) / 100 - 0.5) * 9;
      particlePositions[i * 3] = Math.cos(theta) * r;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: "#94A3B8",
      size: 0.055,
      transparent: true,
      opacity: 0.45,
    });
    const particleField = new THREE.Points(particlesGeo, particlesMat);
    worldGroup.add(particleField);

    // Module nodes + radial links
    const nodeGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const nodeMeshes = new Map<ModuleId, THREE.Mesh>();
    const nodeMaterials = new Map<ModuleId, THREE.MeshStandardMaterial>();
    const nodeBaseCoords = new Map<ModuleId, THREE.Vector3>();
    const radialGeos: THREE.BufferGeometry[] = [];

    const radialMat = new THREE.LineBasicMaterial({
      color: "#94A3B8",
      transparent: true,
      opacity: 0.18,
    });

    MODULES.forEach((mod, idx) => {
      const angle = (idx / MODULES.length) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * orbitRadius;
      const z = Math.sin(angle) * orbitRadius;
      const basePos = new THREE.Vector3(x, 0, z);
      nodeBaseCoords.set(mod, basePos);

      const mat = new THREE.MeshStandardMaterial({
        color: "#F8FAFC",
        emissive: "#0F172A",
        emissiveIntensity: 0.2,
        roughness: 0.35,
        metalness: 0.45,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(basePos);
      mesh.userData.moduleId = mod;
      worldGroup.add(mesh);

      nodeMeshes.set(mod, mesh);
      nodeMaterials.set(mod, mat);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        basePos.clone(),
      ]);
      const line = new THREE.Line(lineGeo, radialMat);
      worldGroup.add(line);
      radialGeos.push(lineGeo);
    });

    // Active route beam & traveling signal packet
    const routePoints = [new THREE.Vector3(), new THREE.Vector3()];
    const routeGeo = new THREE.BufferGeometry().setFromPoints(routePoints);
    const routeMat = new THREE.LineBasicMaterial({
      color: "#D4A047",
      transparent: true,
      opacity: 0.85,
    });
    const routeLine = new THREE.Line(routeGeo, routeMat);
    worldGroup.add(routeLine);

    const packetGeo = new THREE.SphereGeometry(0.13, 16, 16);
    const packetMat = new THREE.MeshBasicMaterial({ color: "#D8A45B" });
    const packetMesh = new THREE.Mesh(packetGeo, packetMat);
    worldGroup.add(packetMesh);

    // Raycaster for direct 3D node clicks
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onCanvasPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onCanvasPointerUp = (e: PointerEvent) => {
      const movedDist = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (movedDist > 6) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      const targets = Array.from(nodeMeshes.values());
      const hits = raycaster.intersectObjects(targets, false);
      if (hits.length > 0) {
        const hitMod = hits[0].object.userData.moduleId as ModuleId | undefined;
        if (hitMod) {
          selectModuleRef.current(hitMod);
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onCanvasPointerDown);
    renderer.domElement.addEventListener("pointerup", onCanvasPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    let prevTime = performance.now();
    const currentCamPos = camera.position.clone();
    const desiredCamPos = new THREE.Vector3();

    const animate = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const snap = snapshotRef.current;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      const autoOrbitAngle = now * 0.00014;
      desiredCamPos.set(
        Math.sin(autoOrbitAngle) * 1.1 + px * 3.1,
        1.45 + Math.cos(now * 0.00022) * 0.35 - py * 1.8,
        11.2 + Math.cos(autoOrbitAngle) * 0.7 - Math.abs(px) * 0.9
      );

      const camSmooth = 1 - Math.exp(-4.5 * dt);
      currentCamPos.lerp(desiredCamPos, camSmooth);
      camera.position.copy(currentCamPos);

      cameraLookTarget.set(px * 0.6, -py * 0.35, 0);
      camera.lookAt(cameraLookTarget);

      coreMesh.rotation.y += 0.38 * dt;
      coreMesh.rotation.x += 0.16 * dt;
      coreLight.intensity = 3.0 + Math.sin(now * 0.003) * 0.45;
      particleField.rotation.y += 0.025 * dt;

      MODULES.forEach((mod, idx) => {
        const mesh = nodeMeshes.get(mod);
        const mat = nodeMaterials.get(mod);
        const base = nodeBaseCoords.get(mod);
        if (!mesh || !mat || !base) return;

        const hoverY = Math.sin(now * 0.0018 + idx * 1.1) * 0.22;
        mesh.position.set(base.x, base.y + hoverY, base.z);

        const isFocused = snap.focusedModule === mod;
        const targetScale = isFocused ? 1.42 : 1.0;
        mesh.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          1 - Math.exp(-8 * dt)
        );

        mat.color.set(isFocused ? "#D4A047" : "#F8FAFC");
        mat.emissive.set(isFocused ? "#B45309" : "#0F172A");
        mat.emissiveIntensity = isFocused ? 0.55 : 0.15;
      });

      const [fromMod, toMod] = snap.activeRoute;
      const fromMesh = nodeMeshes.get(fromMod);
      const toMesh = nodeMeshes.get(toMod);

      if (fromMesh && toMesh) {
        const posAttr = routeGeo.getAttribute("position") as THREE.BufferAttribute;
        posAttr.setXYZ(0, fromMesh.position.x, fromMesh.position.y, fromMesh.position.z);
        posAttr.setXYZ(1, toMesh.position.x, toMesh.position.y, toMesh.position.z);
        posAttr.needsUpdate = true;

        const t = snap.pulseProgress;
        const arcLift = Math.sin(t * Math.PI) * 0.55;
        packetMesh.position.set(
          fromMesh.position.x + (toMesh.position.x - fromMesh.position.x) * t,
          fromMesh.position.y + (toMesh.position.y - fromMesh.position.y) * t + arcLift,
          fromMesh.position.z + (toMesh.position.z - fromMesh.position.z) * t
        );
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onCanvasPointerDown);
      renderer.domElement.removeEventListener("pointerup", onCanvasPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      nodeGeo.dispose();
      nodeMaterials.forEach((m) => m.dispose());
      radialGeos.forEach((g) => g.dispose());
      radialMat.dispose();
      routeGeo.dispose();
      routeMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    selectModule(matchPromptToModule(promptInput));
  };

  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden bg-[#071827] text-[#F8FAFC]">
      <div
        ref={containerRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-between px-6 py-8">
        {/* Top telemetry strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/15 pb-4 font-mono text-xs text-[#94A3B8]">
          <span>DIGINEXAI // 6 ACTIVE MODULES · DETERMINISTIC WORKFLOWS</span>
          <span>
            MODE:{" "}
            <strong className="text-[#D4A047]">
              {snapshot.mode.toUpperCase()}
            </strong>{" "}
            · LATENCY:{" "}
            <strong className="text-[#F8FAFC]">{snapshot.latencyMs}ms</strong> ·
            SYNC: <strong className="text-[#F8FAFC]">{snapshot.syncRatio}%</strong>
          </span>
        </div>

        {/* Live Pulse & Prompt Command Pill */}
        <form
          onSubmit={handlePromptSubmit}
          className="pointer-events-auto mx-auto mt-4 flex w-full max-w-xl items-center gap-2 rounded-full border border-slate-300/20 bg-[#090D16]/80 p-1.5 backdrop-blur-md"
        >
          <input
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="Describe a bottleneck (e.g. automate document verification)..."
            aria-label="Route a business bottleneck to a DigiNexAI module"
            className="flex-1 bg-transparent px-4 py-1.5 font-mono text-xs text-[#F8FAFC] placeholder:text-[#94A3B8]/70 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#D4A047] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#071827] transition hover:bg-[#D8A45B]"
          >
            Route
          </button>
        </form>

        {/* Bottom spotlight + interactive module buttons */}
        <div className="mt-auto grid gap-6 pt-12 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div className="pointer-events-auto rounded-2xl border border-slate-300/15 bg-[#090D16]/75 p-6 backdrop-blur-md">
            <p className="font-mono text-xs uppercase tracking-widest text-[#D4A047]">
              ACTIVE SIGNAL · {snapshot.activeRoute[0]} → {snapshot.activeRoute[1]}
            </p>
            <h1 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {snapshot.focusedModule}
            </h1>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {MODULE_NOTES[snapshot.focusedModule]}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/ecosystem"
                className="rounded-lg bg-[#D4A047] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#071827] transition hover:bg-[#D8A45B]"
              >
                Enter Ecosystem ↗
              </Link>
              <button
                type="button"
                onClick={() => selectModule(null)}
                className="rounded-lg border border-slate-400/25 px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition hover:border-[#D4A047]/60 hover:text-[#F8FAFC]"
              >
                Resume Auto-Cycle
              </button>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap gap-2 md:justify-end">
            {MODULES.map((mod) => {
              const active = snapshot.focusedModule === mod;
              return (
                <button
                  key={mod}
                  type="button"
                  onClick={() => selectModule(mod)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                    active
                      ? "border-[#D4A047] bg-[#D4A047]/15 text-[#F8FAFC]"
                      : "border-slate-400/20 bg-[#090D16]/60 text-[#94A3B8] hover:border-slate-300/40 hover:text-[#F8FAFC]"
                  }`}
                >
                  {mod}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
