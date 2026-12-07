"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { Rotate3d } from "lucide-react";
import { createMarblePhysicalMaterial } from "./marbleShader";

interface MarbleBustStageProps {
  scrollProgress?: number; // 0..1
  activeChapter?: number; // 0..4
  mode?: "hero" | "chapters";
  className?: string;
}

const SCULPTURE_ANGLES = [
  {
    label: "0° Marble Bust",
    src: "/images/sculptures/hero-marble-bust.jpg",
  },
  {
    label: "90° Facial Harmony",
    src: "/images/sculptures/ai-woman-face.jpg",
  },
  {
    label: "180° Posterior 360°",
    src: "/images/sculptures/ai-woman-bbl.jpg",
  },
  {
    label: "270° Torso Proportion",
    src: "/images/sculptures/ai-woman-torso.jpg",
  },
];

export function MarbleBustStage({
  scrollProgress = 0,
  activeChapter = 0,
  mode = "hero",
  className = "",
}: MarbleBustStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(scrollProgress);
  const chapterRef = useRef(activeChapter);
  const [viewMode, setViewMode] = useState<"sculptural" | "glb">("sculptural");
  const viewModeRef = useRef(viewMode);
  const [angleDeg, setAngleDeg] = useState(0);
  const [fallbackMode, setFallbackMode] = useState(false);

  progressRef.current = scrollProgress;
  chapterRef.current = activeChapter;
  viewModeRef.current = viewMode;

  const manualAngleRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isNarrowMobile = window.innerWidth < 640;

    if (prefersReduced || isNarrowMobile) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.05, 4.35);

    // Museum Lighting Rig
    scene.add(new THREE.AmbientLight("#d7e4f2", 0.85));

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.85);
    keyLight.position.set(2.8, 3.0, 3.6);
    scene.add(keyLight);

    const iceRim = new THREE.SpotLight("#9ad1e6", 5.5, 16, Math.PI / 4, 0.65);
    iceRim.position.set(-3.2, 2.0, 1.8);
    scene.add(iceRim);

    const champagneFill = new THREE.PointLight("#d4c0a1", 2.4, 12);
    champagneFill.position.set(2.5, -1.2, 2.2);
    scene.add(champagneFill);

    // ------------------------------------------------------------
    // 1. 360° Depth-Lit Sculptural Relief Stage (4 seamless angles)
    // ------------------------------------------------------------
    const texLoader = new THREE.TextureLoader();
    const textures = SCULPTURE_ANGLES.map((item) => {
      const tex = texLoader.load(item.src);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });

    // Subtle radial alpha fade so the obsidian background blends seamlessly
    const alphaCanvas = document.createElement("canvas");
    alphaCanvas.width = 256;
    alphaCanvas.height = 256;
    const actx = alphaCanvas.getContext("2d")!;
    const ag = actx.createRadialGradient(128, 128, 70, 128, 128, 126);
    ag.addColorStop(0, "#ffffff");
    ag.addColorStop(0.76, "#e6e6e6");
    ag.addColorStop(1, "#000000");
    actx.fillStyle = ag;
    actx.fillRect(0, 0, 256, 256);
    const alphaTex = new THREE.CanvasTexture(alphaCanvas);

    // Smooth curved arc geometry (no RGB vertex displacement so skin & marble textures never warp)
    const reliefGeo = new THREE.PlaneGeometry(2.55, 3.35, 32, 32);
    const reliefMatA = new THREE.MeshStandardMaterial({
      map: textures[0],
      alphaMap: alphaTex,
      transparent: true,
      opacity: 1,
      roughness: 0.72,
      metalness: 0.02,
    });
    const reliefMatB = new THREE.MeshStandardMaterial({
      map: textures[1],
      alphaMap: alphaTex,
      transparent: true,
      opacity: 0,
      roughness: 0.72,
      metalness: 0.02,
    });

    const reliefGroup = new THREE.Group();
    const reliefMeshA = new THREE.Mesh(reliefGeo, reliefMatA);
    const reliefMeshB = new THREE.Mesh(reliefGeo, reliefMatB);
    reliefMeshB.position.z = 0.002;
    reliefGroup.add(reliefMeshA);
    reliefGroup.add(reliefMeshB);
    scene.add(reliefGroup);

    // ------------------------------------------------------------
    // 2. Seamless V2 3D GLB Sculpture (Alternate Inspection Mode)
    // ------------------------------------------------------------
    const glbGroup = new THREE.Group();
    glbGroup.visible = false;
    scene.add(glbGroup);
    const marble = createMarblePhysicalMaterial();
    let bustModel: THREE.Group | null = null;
    let contourModel: THREE.Group | null = null;
    let disposed = false;

    const gltfLoader = new GLTFLoader();
    gltfLoader.load("/models/marble-bust.glb", (gltf) => {
      if (disposed) return;
      const obj = gltf.scene;
      obj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          (c as THREE.Mesh).material = marble.material;
        }
      });
      bustModel = obj;
      bustModel.scale.setScalar(1.02);
      glbGroup.add(bustModel);
    });

    if (mode === "chapters") {
      gltfLoader.load("/models/body-contour.glb", (gltf) => {
        if (disposed) return;
        const obj = gltf.scene;
        obj.traverse((c) => {
          if ((c as THREE.Mesh).isMesh) {
            (c as THREE.Mesh).material = marble.material;
          }
        });
        contourModel = obj;
        contourModel.visible = false;
        contourModel.scale.setScalar(0.96);
        glbGroup.add(contourModel);
      });
    }

    // ------------------------------------------------------------
    // 3. Orbiting 3D Telemetry Rings & Dust Particles
    // ------------------------------------------------------------
    const ringGroup = new THREE.Group();
    const ringGeo1 = new THREE.TorusGeometry(1.52, 0.004, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: "#9ad1e6",
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.25;
    ringGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.74, 0.003, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: "#d4c0a1",
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 1.9;
    ring2.rotation.y = 0.45;
    ringGroup.add(ring2);
    scene.add(ringGroup);

    const pCount = 110;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 5.2;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: "#b7deee",
      size: 0.022,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ------------------------------------------------------------
    // Interactive 360° Drag & Hover Controls
    // ------------------------------------------------------------
    let dragging = false;
    let lastX = 0;
    let dragAngle = 0;
    let pointerX = 0;
    let pointerY = 0;

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (dragging) {
        dragAngle += (e.clientX - lastX) * 0.45; // degrees
        lastX = e.clientX;
        manualAngleRef.current = dragAngle;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    let lastShownDeg = -1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const prog = progressRef.current;
      const ch = chapterRef.current;
      const isGlb = viewModeRef.current === "glb";

      reliefGroup.visible = !isGlb;
      glbGroup.visible = isGlb;

      // Compute continuous 360° angle (0..360) from scroll/chapter + user drag
      const scrollDeg = mode === "hero" ? prog * 180 : ch * 90;
      const rawDeg = scrollDeg + manualAngleRef.current;
      const normalized = ((rawDeg % 360) + 360) % 360;

      const rounded = Math.round(normalized);
      if (rounded !== lastShownDeg) {
        lastShownDeg = rounded;
        setAngleDeg(rounded);
      }

      if (!isGlb) {
        // Map 360° across the 4 classical sculpture angles smoothly
        const quadrant = normalized / 90; // 0..4
        const idxA = Math.floor(quadrant) % 4;
        const idxB = (idxA + 1) % 4;
        const blend = quadrant - Math.floor(quadrant);

        if (reliefMatA.map !== textures[idxA]) {
          reliefMatA.map = textures[idxA];
          reliefMatA.needsUpdate = true;
        }
        if (reliefMatB.map !== textures[idxB]) {
          reliefMatB.map = textures[idxB];
          reliefMatB.needsUpdate = true;
        }

        reliefMatA.opacity = 1 - blend;
        reliefMatB.opacity = blend;

        // Gentle museum parallax tilt (keeps surface crisp without distorting skin)
        const tiltY = Math.sin((normalized * Math.PI) / 180) * 0.09 + pointerX * 0.1;
        const tiltX = pointerY * 0.05;
        reliefGroup.rotation.y += (tiltY - reliefGroup.rotation.y) * 0.08;
        reliefGroup.rotation.x += (tiltX - reliefGroup.rotation.x) * 0.08;
        reliefGroup.position.y = Math.sin(t * 0.9) * 0.04;

        // Sweep rim lights across the marble face
        iceRim.position.x = -3.0 + Math.sin(t * 0.55) * 0.8 + pointerX * 1.1;
        champagneFill.position.x = 2.4 + Math.cos(t * 0.45) * 0.6;
      } else {
        if (bustModel && contourModel) {
          const showContour = ch === 1 || ch === 3;
          bustModel.visible = !showContour;
          contourModel.visible = showContour;
        }
        const targetRotY = (normalized * Math.PI) / 180 + pointerX * 0.25;
        glbGroup.rotation.y += (targetRotY - glbGroup.rotation.y) * 0.08;
        glbGroup.rotation.x += (pointerY * 0.08 - glbGroup.rotation.x) * 0.08;
        glbGroup.position.y = Math.sin(t * 0.9) * 0.05;
      }

      ringGroup.rotation.z = t * 0.14;
      ring1.rotation.y = Math.sin(t * 0.25) * 0.25;
      ring2.rotation.z = -t * 0.1;
      particles.rotation.y = t * 0.035;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      textures.forEach((tx) => tx.dispose());
      alphaTex.dispose();
      reliefGeo.dispose();
      reliefMatA.dispose();
      reliefMatB.dispose();
      marble.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [mode]);

  if (fallbackMode) {
    const activeIdx = Math.min(3, Math.floor(angleDeg / 90));
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#05070b] ${className}`}
      >
        <img
          src={SCULPTURE_ANGLES[activeIdx].src}
          alt={SCULPTURE_ANGLES[activeIdx].label}
          className="h-[340px] w-full object-contain"
        />
        <div className="mt-2 flex flex-wrap justify-center gap-1.5 px-3 pb-3">
          {SCULPTURE_ANGLES.map((ang, i) => (
            <button
              key={ang.label}
              type="button"
              onClick={() => setAngleDeg(i * 90)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition ${
                activeIdx === i
                  ? "bg-[#9ad1e6] text-[#05070b]"
                  : "border border-[#c5cdd9]/20 text-[#c5cdd9]"
              }`}
            >
              {ang.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full cursor-grab active:cursor-grabbing ${className}`}
    >
      {/* Top 360° Interactive Controls */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
        <span className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[#9ad1e6]/35 bg-[#05070b]/85 px-2.5 py-1 text-[10px] text-[#9ad1e6] backdrop-blur-md">
          <Rotate3d className="h-3 w-3" />
          {angleDeg}° / 360°
        </span>
        <button
          type="button"
          onClick={() =>
            setViewMode((v) => (v === "sculptural" ? "glb" : "sculptural"))
          }
          className="font-mono-tech rounded-full border border-[#d4c0a1]/35 bg-[#05070b]/85 px-2.5 py-1 text-[10px] text-[#d4c0a1] backdrop-blur-md transition hover:border-[#9ad1e6] hover:text-white"
        >
          {viewMode === "sculptural" ? "3D GLB Mesh" : "Sculptural 360°"}
        </button>
      </div>

      {/* Angle Quick-Jump Pills */}
      <div className="absolute bottom-24 left-4 right-4 z-20 hidden justify-center gap-1.5 sm:flex">
        {SCULPTURE_ANGLES.map((ang, i) => {
          const isActive = Math.floor(((angleDeg + 45) % 360) / 90) === i;
          return (
            <button
              key={ang.label}
              type="button"
              onClick={() => {
                manualAngleRef.current = i * 90 - (mode === "hero" ? progressRef.current * 180 : chapterRef.current * 90);
                setAngleDeg(i * 90);
              }}
              className={`rounded-full px-2.5 py-1 text-[10px] backdrop-blur-md transition ${
                isActive
                  ? "border border-[#9ad1e6] bg-[#9ad1e6]/20 text-white"
                  : "border border-[#c5cdd9]/15 bg-[#05070b]/75 text-[#8a95a8] hover:text-white"
              }`}
            >
              {ang.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
