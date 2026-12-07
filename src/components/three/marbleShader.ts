import * as THREE from "three";

export function createCarraraMarbleMaps(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext("2d")!;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext("2d")!;

  // Base pearl white marble tone
  const grad = cctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, "#f5f7fb");
  grad.addColorStop(0.5, "#eaedf4");
  grad.addColorStop(1, "#f2f3f7");
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, size, size);

  rctx.fillStyle = "#484848";
  rctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random helper for clean mineral veining
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Subtle mineral clouding
  for (let i = 0; i < 40; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 45 + rand() * 110;
    const g = cctx.createRadialGradient(x, y, 2, x, y, r);
    const cool = i % 3 === 0;
    g.addColorStop(
      0,
      cool ? "rgba(182, 198, 218, 0.14)" : "rgba(212, 198, 178, 0.08)"
    );
    g.addColorStop(1, "rgba(245, 247, 251, 0)");
    cctx.fillStyle = g;
    cctx.fillRect(0, 0, size, size);
  }

  // Fine Carrara silver & subtle champagne mineral veins
  for (let v = 0; v < 28; v++) {
    let x = rand() * size;
    let y = rand() * size;
    cctx.beginPath();
    cctx.moveTo(x, y);
    rctx.beginPath();
    rctx.moveTo(x, y);

    const steps = 18;
    const angleBase = rand() * Math.PI * 2;
    for (let s = 0; s < steps; s++) {
      const angle = angleBase + (rand() - 0.5) * 0.9;
      x += Math.cos(angle) * 26;
      y += Math.sin(angle) * 26;
      cctx.lineTo(x, y);
      rctx.lineTo(x, y);
    }

    const isChampagne = v % 7 === 0;
    cctx.strokeStyle = isChampagne
      ? `rgba(196, 178, 152, ${0.09 + rand() * 0.12})`
      : `rgba(130, 145, 168, ${0.08 + rand() * 0.16})`;
    cctx.lineWidth = 0.6 + rand() * 1.8;
    cctx.stroke();

    rctx.strokeStyle = "rgba(120, 120, 120, 0.25)";
    rctx.lineWidth = 1.2;
    rctx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, roughnessMap };
}

export function createMarblePhysicalMaterial(): {
  material: THREE.MeshPhysicalMaterial;
  dispose: () => void;
} {
  const { map, roughnessMap } = createCarraraMarbleMaps();
  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#f3f5fa"),
    map,
    roughnessMap,
    roughness: 0.24,
    metalness: 0.03,
    clearcoat: 0.42,
    clearcoatRoughness: 0.26,
    sheen: 0.72,
    sheenRoughness: 0.35,
    sheenColor: new THREE.Color("#9ad1e6"),
    reflectivity: 0.65,
    iridescence: 0.12,
    iridescenceIOR: 1.35,
  });

  return {
    material,
    dispose: () => {
      map.dispose();
      roughnessMap.dispose();
      material.dispose();
    },
  };
}
