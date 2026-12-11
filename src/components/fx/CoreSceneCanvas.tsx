"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { SceneId } from "@/components/os/OSProvider";
import { assetPath } from "@/lib/asset-path";

interface CoreSceneCanvasProps {
  dark?: boolean;
  pedestal?: boolean;
  sceneId?: SceneId;
  pointerRef?: React.MutableRefObject<{ x: number; y: number }>;
  pulseProgress?: number;
  className?: string;
}

export function CoreSceneCanvas({
  dark = false,
  pedestal = false,
  sceneId = "CORE",
  pointerRef,
  pulseProgress = 0,
  className = "",
}: CoreSceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneIdRef = useRef<SceneId>(sceneId);
  const pulseRef = useRef<number>(pulseProgress);

  useEffect(() => {
    sceneIdRef.current = sceneId;
  }, [sceneId]);

  useEffect(() => {
    pulseRef.current = pulseProgress;
  }, [pulseProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, pedestal ? 0.5 : 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, dark ? 0.9 : 1.2);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xad8aff, 2.3);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      dark ? 0xffffff : 0x343849,
      1.6
    );
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // 1. CORE DEVICE GROUP (placeholder monolith replaced by device-13-opt.glb)
    const coreGroup = new THREE.Group();
    const fallbackGroup = new THREE.Group();
    const coreMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 2.15, 0.28, 2, 2, 1),
      new THREE.MeshPhysicalMaterial({
        color: dark ? 0x16171f : 0x343849,
        metalness: 0.55,
        roughness: 0.22,
        clearcoat: 0.8,
      })
    );
    const wireMesh = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.62, 2.22, 0.34)),
      new THREE.LineBasicMaterial({
        color: 0xad8aff,
        transparent: true,
        opacity: 0.65,
      })
    );
    const innerMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshBasicMaterial({ color: 0xad8aff, wireframe: true })
    );
    innerMesh.position.z = 0.22;
    fallbackGroup.add(coreMesh, wireMesh, innerMesh);
    coreGroup.add(fallbackGroup);

    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.012, 16, 96),
      new THREE.MeshBasicMaterial({
        color: dark ? 0xffffff : 0x343849,
        transparent: true,
        opacity: 0.35,
      })
    );
    ringMesh.rotation.x = Math.PI * 0.38;
    coreGroup.add(ringMesh);

    // Autonomous signal packet orbiting along the ring
    const signalPacket = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xd4a047 })
    );
    coreGroup.add(signalPacket);
    scene.add(coreGroup);

    // 2. REEVES (CYBERNETIC SYNAPSE ENTITY) GROUP
    const reevesGroup = new THREE.Group();
    const reevesHead = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.05, 1),
      new THREE.MeshBasicMaterial({ color: 0xad8aff, wireframe: true })
    );
    const reevesInner = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1528,
        metalness: 0.7,
        roughness: 0.2,
      })
    );
    const reevesHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.5, 0.018, 12, 80),
      new THREE.MeshBasicMaterial({ color: 0xad8aff })
    );
    reevesHalo.rotation.x = Math.PI * 0.45;
    reevesGroup.add(reevesHead, reevesInner, reevesHalo);
    scene.add(reevesGroup);

    // 3. VOSS (ARCHITECT ETHERA ENTITY) GROUP
    const vossGroup = new THREE.Group();
    const vossCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({ color: 0x00d4aa, wireframe: true })
    );
    const vossCore = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.68, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x0b2220,
        metalness: 0.65,
        roughness: 0.18,
      })
    );
    const vossRing = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.25, 0.015, 96, 12),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
      })
    );
    vossGroup.add(vossCrystal, vossCore, vossRing);
    scene.add(vossGroup);

    if (pedestal) {
      const pedMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.3, 1.5, 0.45, 6),
        new THREE.MeshStandardMaterial({
          color: 0x0c0c0f,
          metalness: 0.4,
          roughness: 0.7,
        })
      );
      pedMesh.position.y = -1.45;
      scene.add(pedMesh);
    }

    // Warm up shaders across all 3 scene groups
    renderer.compile(scene, camera);

    // Load HDRI + Draco GLB device model without blocking initial render
    let disposed = false;
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(assetPath("/draco/gltf/"));

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const rgbeLoader = new RGBELoader();
    rgbeLoader.load(
      assetPath("/models/baked-hdri-0-512.hdr"),
      (texture) => {
        if (disposed) return;
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;
      },
      undefined,
      () => {
        // fallback lights already active
      }
    );

    gltfLoader.load(
      assetPath("/models/device-13-opt.glb"),
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.65 / maxDim;
        model.scale.setScalar(scale);
        model.position.sub(center.multiplyScalar(scale));

        coreGroup.remove(fallbackGroup);
        coreGroup.add(model);
        renderer.compile(scene, camera);
      },
      undefined,
      () => {
        // keep procedural fallback if model fails
      }
    );

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const visObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "150px" }
    );
    visObs.observe(container);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const active = sceneIdRef.current;
      const px = pointerRef?.current.x ?? pointer.x;
      const py = pointerRef?.current.y ?? pointer.y;

      coreGroup.visible = active === "CORE";
      reevesGroup.visible = active === "REEVES";
      vossGroup.visible = active === "VOSS";

      const target =
        active === "REEVES"
          ? reevesGroup
          : active === "VOSS"
          ? vossGroup
          : coreGroup;

      target.rotation.y +=
        (px * 0.52 + Math.sin(t * 0.5) * 0.18 - target.rotation.y) * 0.06;
      target.rotation.x +=
        (-py * 0.3 + Math.cos(t * 0.4) * 0.08 - target.rotation.x) *
        0.06;
      target.position.y = Math.sin(t * 1.1) * 0.07;

      const angle = pulseRef.current * Math.PI * 2;
      signalPacket.position.set(
        Math.cos(angle) * 1.45,
        Math.sin(angle) * 1.45 * Math.cos(Math.PI * 0.38),
        Math.sin(angle) * 1.45 * Math.sin(Math.PI * 0.38)
      );

      innerMesh.rotation.y = t * 0.8;
      ringMesh.rotation.z = t * 0.25;
      reevesHalo.rotation.z = t * 0.45;
      vossRing.rotation.z = -t * 0.3;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      visObs.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      dracoLoader.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [dark, pedestal]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D DiginexAI Core"
      className={`relative h-full w-full ${className}`}
    />
  );
}
