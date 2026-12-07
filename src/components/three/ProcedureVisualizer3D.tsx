"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { createMarblePhysicalMaterial } from "./marbleShader";

export type RenderStyle = "sculptural" | "contour" | "glb";

interface ProcedureVisualizer3DProps {
  model: "bust" | "contour";
  sculptureImage?: string;
  focusY: number;
  cameraDistance: number;
  cameraAngle: number;
  highlightColor?: string;
  zoneTitle: string;
  zoneDescription: string;
}

export function ProcedureVisualizer3D({
  model,
  sculptureImage = "/images/sculptures/contour-torso-study.jpg",
  focusY,
  cameraDistance,
  cameraAngle,
  highlightColor = "#9ad1e6",
  zoneTitle,
  zoneDescription,
}: ProcedureVisualizer3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [renderStyle, setRenderStyle] = useState<RenderStyle>("sculptural");
  const [fallback, setFallback] = useState(false);

  const styleRef = useRef(renderStyle);
  const targetCamRef = useRef({ focusY, cameraDistance, cameraAngle });
  const imgSrcRef = useRef(sculptureImage);
  styleRef.current = renderStyle;
  targetCamRef.current = { focusY, cameraDistance, cameraAngle };
  imgSrcRef.current = sculptureImage;

  const updateTextureRef = useRef<((src: string) => void) | null>(null);

  useEffect(() => {
    updateTextureRef.current?.(sculptureImage);
  }, [sculptureImage]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isNarrowMobile = window.innerWidth < 768;
    if (prefersReduced || isNarrowMobile) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 520;
    const h = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    camera.position.set(0, 0, 3.6);

    scene.add(new THREE.AmbientLight("#d0dfef", 0.85));
    const key = new THREE.DirectionalLight("#ffffff", 1.9);
    key.position.set(2.5, 3.0, 3.0);
    scene.add(key);

    const rim = new THREE.SpotLight(highlightColor, 5.2, 14, Math.PI / 4, 0.6);
    rim.position.set(-2.8, 1.8, 2.0);
    scene.add(rim);

    // Soft radial fade mask for seamless obsidian integration
    const alphaCanvas = document.createElement("canvas");
    alphaCanvas.width = 256;
    alphaCanvas.height = 256;
    const actx = alphaCanvas.getContext("2d")!;
    const ag = actx.createRadialGradient(128, 128, 72, 128, 128, 126);
    ag.addColorStop(0, "#ffffff");
    ag.addColorStop(0.78, "#eaeaea");
    ag.addColorStop(1, "#000000");
    actx.fillStyle = ag;
    actx.fillRect(0, 0, 256, 256);
    const alphaTex = new THREE.CanvasTexture(alphaCanvas);

    const texLoader = new THREE.TextureLoader();
    let activeTex = texLoader.load(imgSrcRef.current);
    activeTex.colorSpace = THREE.SRGBColorSpace;

    // Crisp non-warping plane (removes RGB height-displacement distortion on skin)
    const reliefGeo = new THREE.PlaneGeometry(2.35, 3.05, 24, 24);
    const reliefMat = new THREE.MeshStandardMaterial({
      map: activeTex,
      alphaMap: alphaTex,
      transparent: true,
      roughness: 0.72,
      metalness: 0.02,
    });

    const reliefMesh = new THREE.Mesh(reliefGeo, reliefMat);
    scene.add(reliefMesh);

    updateTextureRef.current = (src: string) => {
      const next = texLoader.load(src);
      next.colorSpace = THREE.SRGBColorSpace;
      activeTex.dispose();
      activeTex = next;
      reliefMat.map = next;
      reliefMat.needsUpdate = true;
    };

    // GLB Inspection Mesh (Seamless V2, no ugly wireframe grid)
    const marble = createMarblePhysicalMaterial();
    const glbGroup = new THREE.Group();
    glbGroup.visible = false;
    scene.add(glbGroup);

    let disposed = false;
    const loader = new GLTFLoader();
    const assetPath =
      model === "bust" ? "/models/marble-bust.glb" : "/models/body-contour.glb";

    loader.load(assetPath, (gltf) => {
      if (disposed) return;
      const obj = gltf.scene;
      obj.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          (c as THREE.Mesh).material = marble.material;
        }
      });
      glbGroup.add(obj);
    });

    // Illustrative anatomical zone indicator ring
    const zoneRingGeo = new THREE.TorusGeometry(0.92, 0.007, 12, 80);
    const zoneRingMat = new THREE.MeshBasicMaterial({
      color: highlightColor,
      transparent: true,
      opacity: 0.65,
    });
    const zoneRing = new THREE.Mesh(zoneRingGeo, zoneRingMat);
    zoneRing.rotation.x = Math.PI / 2.15;
    scene.add(zoneRing);

    // Interactive drag rotation
    let dragging = false;
    let dragOffset = 0;
    let lastX = 0;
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
      if (!dragging) return;
      dragOffset += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };

    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 520;
      const ch = container.clientHeight || 420;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let currentAngle = targetCamRef.current.cameraAngle;
    let currentY = targetCamRef.current.focusY;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const target = targetCamRef.current;

      currentAngle += (target.cameraAngle - currentAngle) * 0.06;
      currentY += (target.focusY - currentY) * 0.06;

      const style = styleRef.current;
      const isGlb = style === "glb";
      reliefMesh.visible = !isGlb;
      glbGroup.visible = isGlb;

      if (!isGlb) {
        camera.position.set(0, 0.05, 3.6);
        camera.lookAt(0, 0.05, 0);
        const tiltY = Math.sin(dragOffset + t * 0.35) * 0.1 + pointerX * 0.11;
        reliefMesh.rotation.y += (tiltY - reliefMesh.rotation.y) * 0.08;
        reliefMesh.rotation.x += (pointerY * 0.05 - reliefMesh.rotation.x) * 0.08;

        if (style === "contour") {
          rim.intensity = 7.5;
          key.intensity = 1.35;
          reliefMat.emissive = new THREE.Color("#0b2236");
        } else {
          rim.intensity = 4.2;
          key.intensity = 1.85;
          reliefMat.emissive = new THREE.Color("#000000");
        }
        rim.position.x = -2.5 + Math.sin(t * 0.7) * 1.4 + pointerX * 1.2;
      } else {
        const orbit = currentAngle + dragOffset + Math.sin(t * 0.35) * 0.16;
        camera.position.set(
          Math.sin(orbit) * target.cameraDistance,
          currentY + 0.15,
          Math.cos(orbit) * target.cameraDistance
        );
        camera.lookAt(0, currentY, 0);
      }

      zoneRing.position.y = currentY * 0.85;
      zoneRing.scale.setScalar(1 + Math.sin(t * 2.1) * 0.035);
      zoneRing.rotation.z = t * 0.2;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      activeTex.dispose();
      alphaTex.dispose();
      reliefGeo.dispose();
      reliefMat.dispose();
      marble.dispose();
      zoneRingGeo.dispose();
      zoneRingMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [model, highlightColor]);

  return (
    <div className="glass-obsidian relative overflow-hidden rounded-3xl border border-[#c5cdd9]/18">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c5cdd9]/12 px-5 py-3.5">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9ad1e6]">
            Illustrative AI Anatomical &amp; 3D Study
          </span>
          <h3 className="text-sm font-medium text-[#f4f6f9]">{zoneTitle}</h3>
        </div>
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="3D shading mode"
        >
          {(
            [
              { id: "sculptural", label: "Sculptural 3D" },
              { id: "contour", label: "Contour Light" },
              { id: "glb", label: "3D Mesh" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setRenderStyle(s.id)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                renderStyle === s.id
                  ? "bg-[#9ad1e6] text-[#05070b]"
                  : "border border-[#c5cdd9]/20 text-[#c5cdd9] hover:border-[#9ad1e6]/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[380px] w-full cursor-grab bg-[#05070b] active:cursor-grabbing sm:h-[440px]">
        {fallback ? (
          <div className="relative flex h-full w-full items-center justify-center">
            <img
              src={sculptureImage}
              alt={zoneTitle}
              className="h-full w-full object-contain"
            />
          </div>
        ) : (
          <div ref={hostRef} className="h-full w-full" />
        )}

        <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#c5cdd9]/15 bg-[#05070b]/85 px-3 py-1 text-[11px] text-[#c5cdd9] backdrop-blur-md">
            Drag to rotate • {zoneDescription}
          </span>
          <span className="font-mono-tech rounded-full border border-[#d4c0a1]/25 bg-[#05070b]/85 px-3 py-1 text-[10px] text-[#d4c0a1] backdrop-blur-md">
            ILLUSTRATIVE AI MODEL • NOT A CLINIC PATIENT
          </span>
        </div>
      </div>
    </div>
  );
}
