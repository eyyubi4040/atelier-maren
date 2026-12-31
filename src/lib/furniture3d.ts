import * as THREE from "three";
import { Product } from "../data/catalog";

type TextureKind = "fabric" | "wood" | "stone" | "rug" | "shadow";
const textureCache = new Map<string, THREE.CanvasTexture>();

function createProceduralTexture(kind: TextureKind, baseHex = "#E6DFD3"): THREE.CanvasTexture {
  const key = `${kind}:${baseHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = kind === "shadow" ? 256 : 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  if (kind === "shadow") {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, "rgba(18, 14, 11, 0.52)");
    grad.addColorStop(0.55, "rgba(18, 14, 11, 0.24)");
    grad.addColorStop(1, "rgba(18, 14, 11, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    textureCache.set(key, tex);
    return tex;
  }

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  if (kind === "fabric" || kind === "rug") {
    // Tactile bouclé / Belgian linen micro-weave
    const step = kind === "rug" ? 4 : 3;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const v = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
        const alpha = (v - 0.5) * (kind === "rug" ? 0.16 : 0.11);
        ctx.fillStyle = alpha > 0 ? `rgba(255,255,255,${alpha})` : `rgba(28,25,23,${-alpha})`;
        ctx.fillRect(x, y, step - 1, step - 1);
      }
    }
    // Subtle cross-thread lines
    ctx.strokeStyle = "rgba(255,255,255,0.04)";
    ctx.lineWidth = 1;
    for (let i = 0; i < size; i += 6) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
  } else if (kind === "wood") {
    // Natural matte walnut / European oak grain streaks
    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin(y * 0.09) * 14 + Math.cos(y * 0.035) * 8;
      const dark = ((Math.sin(y * 31.7) * 43758.5453) % 1 + 1) % 1;
      ctx.strokeStyle =
        dark > 0.5
          ? `rgba(28, 18, 12, ${0.06 + (dark - 0.5) * 0.12})`
          : `rgba(245, 232, 214, ${0.04 + dark * 0.06})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.33, y + wave * 0.3, size * 0.66, y - wave * 0.25, size, y);
      ctx.stroke();
    }
  } else if (kind === "stone") {
    // Honed Denizli travertine organic veins & mineral pores
    for (let i = 0; i < 48; i++) {
      const y = (i / 48) * size;
      const shift = Math.sin(i * 0.7) * 10;
      ctx.strokeStyle = i % 3 === 0 ? "rgba(120, 102, 84, 0.14)" : "rgba(255, 250, 242, 0.16)";
      ctx.lineWidth = 1 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.3, y + shift, size * 0.7, y - shift * 0.6, size, y + shift * 0.3);
      ctx.stroke();
    }
    for (let p = 0; p < 160; p++) {
      const px = (((Math.sin(p * 19.1) * 43758.5) % 1) + 1) % 1 * size;
      const py = (((Math.sin(p * 73.7) * 43758.5) % 1) + 1) % 1 * size;
      ctx.fillStyle = "rgba(92, 78, 64, 0.12)";
      ctx.fillRect(px, py, 3, 1.5);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(kind === "wood" ? 2 : 3, kind === "wood" ? 2 : 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.9, hh * 0.9);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createRoundedSlab(
  width: number,
  height: number,
  depth: number,
  cornerRadius: number,
  bevel = 0.015
): THREE.BufferGeometry {
  const shape = createRoundedRectShape(width, depth, cornerRadius);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, height - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geom.rotateX(Math.PI / 2);
  geom.center();
  return geom;
}

function enableShadows(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function buildSoraSofa(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const fabricTex = createProceduralTexture("fabric", swatchHex);
  const fabricMat = new THREE.MeshStandardMaterial({
    map: fabricTex,
    roughness: 0.92,
    metalness: 0.02,
  });
  const walnutTex = createProceduralTexture("wood", "#4A3528");
  const walnutMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    roughness: 0.58,
    metalness: 0.05,
  });

  // 1. Recessed solid walnut architectural plinth base
  const plinthH = 0.08;
  const plinth = new THREE.Mesh(
    createRoundedSlab(w * 0.92, plinthH, d * 0.84, 0.08, 0.006),
    walnutMat
  );
  plinth.position.y = plinthH / 2;
  group.add(plinth);

  // 2. Lower upholstered chassis
  const deckH = 0.16;
  const deck = new THREE.Mesh(
    createRoundedSlab(w * 0.98, deckH, d * 0.94, 0.16, 0.03),
    fabricMat
  );
  deck.position.y = plinthH + deckH / 2;
  group.add(deck);

  // 3. Three deep sculptural modular seat cushions
  const cushionCount = 3;
  const innerW = w * 0.84;
  const cushionW = innerW / cushionCount - 0.025;
  const cushionH = 0.19;
  const cushionD = d * 0.78;
  for (let i = 0; i < cushionCount; i++) {
    const cx = -innerW / 2 + (i + 0.5) * (innerW / cushionCount);
    const seat = new THREE.Mesh(
      createRoundedSlab(cushionW, cushionH, cushionD, 0.11, 0.04),
      fabricMat
    );
    seat.position.set(cx, plinthH + deckH + cushionH * 0.45, d * 0.08);
    group.add(seat);
  }

  // 4. Sculpted curved wrap-around backrest
  const backH = h - plinthH - deckH * 0.5;
  const backD = d * 0.24;
  const back = new THREE.Mesh(
    createRoundedSlab(w * 0.98, backH, backD, 0.14, 0.055),
    fabricMat
  );
  back.position.set(0, plinthH + deckH * 0.5 + backH / 2, -d * 0.37);
  group.add(back);

  // 5. Rounded embracing left & right armrests
  const armW = w * 0.11;
  const armH = h * 0.72;
  const armD = d * 0.88;
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(
      createRoundedSlab(armW, armH, armD, 0.12, 0.045),
      fabricMat
    );
    arm.position.set(side * (w / 2 - armW / 2), plinthH + armH / 2 + 0.04, -d * 0.03);
    group.add(arm);
  }

  // 6. Soft editorial throw pillows (contrast tones)
  const pillowColors = ["#F4EFE7", "#C6B6A3", "#8E7A68"];
  const pillowPositions = [
    { x: -w * 0.33, ry: 0.28 },
    { x: 0.05, ry: -0.06 },
    { x: w * 0.33, ry: -0.3 },
  ];
  pillowPositions.forEach((p, idx) => {
    const pMat = new THREE.MeshStandardMaterial({
      map: createProceduralTexture("fabric", pillowColors[idx]),
      roughness: 0.94,
    });
    const pillow = new THREE.Mesh(createRoundedSlab(0.46, 0.34, 0.14, 0.08, 0.04), pMat);
    pillow.position.set(p.x, plinthH + deckH + cushionH + 0.13, -d * 0.16);
    pillow.rotation.set(-0.22, p.ry, 0);
    group.add(pillow);
  });

  enableShadows(group);
  return group;
}

function buildArdenTable(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const woodTex = createProceduralTexture("wood", swatchHex);
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.48,
    metalness: 0.04,
  });

  // 1. Solid chamfered racetrack tabletop (4.8cm)
  const topThickness = 0.052;
  const top = new THREE.Mesh(
    createRoundedSlab(w, topThickness, d, d * 0.44, 0.012),
    woodMat
  );
  top.position.y = h - topThickness / 2;
  group.add(top);

  // Under-apron rail connecting pillars
  const apron = new THREE.Mesh(
    createRoundedSlab(w * 0.62, 0.045, d * 0.28, 0.05, 0.005),
    woodMat
  );
  apron.position.y = h - topThickness - 0.02;
  group.add(apron);

  // 2. Twin hand-fluted cylindrical architectural pillar legs
  const legH = h - topThickness;
  const legRadius = Math.min(d * 0.19, 0.2);
  const fluteCount = 16;

  for (const side of [-1, 1]) {
    const pillar = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(legRadius * 0.92, legRadius * 0.94, legH, 24),
      woodMat
    );
    core.position.y = legH / 2;
    pillar.add(core);

    const fluteGeo = new THREE.CylinderGeometry(0.02, 0.02, legH - 0.02, 8);
    for (let f = 0; f < fluteCount; f++) {
      const ang = (f / fluteCount) * Math.PI * 2;
      const flute = new THREE.Mesh(fluteGeo, woodMat);
      flute.position.set(
        Math.cos(ang) * (legRadius * 0.92),
        legH / 2,
        Math.sin(ang) * (legRadius * 0.92)
      );
      pillar.add(flute);
    }

    pillar.position.x = side * (w * 0.27);
    group.add(pillar);
  }

  enableShadows(group);
  return group;
}

function buildVelaArmchair(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const isDarkWood = swatchHex.toLowerCase() === "#5e4536";
  const woodMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("wood", isDarkWood ? "#5A4032" : "#B89772"),
    roughness: 0.45,
    metalness: 0.04,
  });
  const cushionMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("fabric", isDarkWood ? "#DFD7CA" : "#EFE9DF"),
    roughness: 0.92,
  });

  // 4 tapered sculpted legs
  const legGeo = new THREE.CylinderGeometry(0.022, 0.017, 0.38, 12);
  const legOffsets = [
    [-w * 0.4, d * 0.34, 0.08, -0.08],
    [w * 0.4, d * 0.34, 0.08, 0.08],
    [-w * 0.4, -d * 0.34, -0.1, -0.08],
    [w * 0.4, -d * 0.34, -0.1, 0.08],
  ];
  legOffsets.forEach(([x, z, rx, rz]) => {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(x, 0.19, z);
    leg.rotation.set(rx, 0, rz);
    group.add(leg);
  });

  // Wooden seat frame
  const frame = new THREE.Mesh(createRoundedSlab(w * 0.86, 0.055, d * 0.8, 0.06, 0.008), woodMat);
  frame.position.y = 0.34;
  group.add(frame);

  // Sculptural curved armrests + uprights
  for (const side of [-1, 1]) {
    const sx = side * (w * 0.42);
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.34, d * 0.34),
      new THREE.Vector3(sx, 0.57, d * 0.3),
      new THREE.Vector3(sx, 0.59, 0),
      new THREE.Vector3(sx, 0.56, -d * 0.34),
      new THREE.Vector3(sx, 0.34, -d * 0.35),
    ]);
    const armTube = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 28, 0.026, 12, false), woodMat);
    group.add(armTube);
  }

  // Deep bouclé seat cushion
  const seat = new THREE.Mesh(
    createRoundedSlab(w * 0.78, 0.16, d * 0.74, 0.09, 0.038),
    cushionMat
  );
  seat.position.set(0, 0.43, 0.03);
  group.add(seat);

  // Angled embracing backrest cushion
  const back = new THREE.Mesh(
    createRoundedSlab(w * 0.76, h * 0.48, 0.16, 0.09, 0.04),
    cushionMat
  );
  back.position.set(0, 0.63, -d * 0.27);
  back.rotation.x = -0.22;
  group.add(back);

  enableShadows(group);
  return group;
}

function buildMonolitTable(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const stoneTex = createProceduralTexture("stone", swatchHex);
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.72,
    metalness: 0.03,
  });

  // Organic pebble-shaped Denizli travertine slab
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hd = d / 2;
  shape.moveTo(-hw * 0.85, -hd * 0.35);
  shape.bezierCurveTo(-hw, hd * 0.45, -hw * 0.3, hd, hw * 0.2, hd * 0.92);
  shape.bezierCurveTo(hw * 0.92, hd * 0.82, hw * 1.04, -hd * 0.1, hw * 0.75, -hd * 0.78);
  shape.bezierCurveTo(hw * 0.4, -hd * 1.05, -hw * 0.68, -hd * 0.98, -hw * 0.85, -hd * 0.35);

  const topH = 0.058;
  const slabGeo = new THREE.ExtrudeGeometry(shape, {
    depth: topH - 0.016,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 4,
    curveSegments: 28,
  });
  slabGeo.rotateX(Math.PI / 2);
  slabGeo.center();

  const slab = new THREE.Mesh(slabGeo, stoneMat);
  slab.position.y = h - topH / 2;
  group.add(slab);

  // Two sculptural monolith stone pillars
  const legH = h - topH;
  const mainPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(d * 0.24, d * 0.26, legH, 28),
    stoneMat
  );
  mainPillar.scale.set(1.3, 1, 0.85);
  mainPillar.position.set(-w * 0.18, legH / 2, -d * 0.05);
  group.add(mainPillar);

  const accentPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(d * 0.15, d * 0.16, legH, 24),
    stoneMat
  );
  accentPillar.position.set(w * 0.24, legH / 2, d * 0.08);
  group.add(accentPillar);

  enableShadows(group);
  return group;
}

function buildFluteConsole(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const oakMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("wood", swatchHex),
    roughness: 0.52,
    metalness: 0.04,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("stone", "#DFD6C7"),
    roughness: 0.68,
  });
  const legMat = new THREE.MeshStandardMaterial({
    color: "#292524",
    roughness: 0.45,
    metalness: 0.35,
  });

  const legH = 0.2;
  const topH = 0.032;
  const bodyH = h - legH - topH;

  // 4 slim architectural legs
  const legGeo = new THREE.CylinderGeometry(0.018, 0.015, legH, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(sx * (w * 0.44), legH / 2, sz * (d * 0.34));
      group.add(leg);
    }
  }

  // Cabinet main body
  const body = new THREE.Mesh(createRoundedSlab(w * 0.98, bodyH, d * 0.92, 0.04, 0.008), oakMat);
  body.position.y = legH + bodyH / 2;
  group.add(body);

  // Signature vertical fluted wooden slats across front face
  const slatCount = 26;
  const slatGeo = new THREE.CylinderGeometry(0.016, 0.016, bodyH - 0.03, 8);
  const usableW = w * 0.92;
  for (let i = 0; i < slatCount; i++) {
    const x = -usableW / 2 + (i / (slatCount - 1)) * usableW;
    const slat = new THREE.Mesh(slatGeo, oakMat);
    slat.position.set(x, legH + bodyH / 2, d * 0.465);
    group.add(slat);
  }

  // Honed travertine top stone slab
  const topSlab = new THREE.Mesh(createRoundedSlab(w, topH, d, 0.045, 0.006), stoneMat);
  topSlab.position.y = h - topH / 2;
  group.add(topSlab);

  enableShadows(group);
  return group;
}

function buildSolisBed(w: number, d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const linenMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("fabric", swatchHex),
    roughness: 0.92,
  });
  const duvetMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("fabric", "#F4F0E9"),
    roughness: 0.9,
  });
  const walnutMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("wood", "#583F30"),
    roughness: 0.5,
  });

  // Low linen platform base
  const baseH = 0.24;
  const base = new THREE.Mesh(createRoundedSlab(w * 0.9, baseH, d * 0.94, 0.08, 0.02), linenMat);
  base.position.set(0, baseH / 2 + 0.02, 0.04);
  group.add(base);

  // Winged architectural headboard
  const head = new THREE.Mesh(createRoundedSlab(w * 1.18, h, 0.14, 0.08, 0.025), linenMat);
  head.position.set(0, h / 2, -d / 2 + 0.07);
  group.add(head);

  // Twin upholstered headboard cushions
  for (const sx of [-1, 1]) {
    const pad = new THREE.Mesh(
      createRoundedSlab(w * 0.41, h * 0.54, 0.12, 0.06, 0.03),
      linenMat
    );
    pad.position.set(sx * (w * 0.22), h * 0.58, -d / 2 + 0.17);
    group.add(pad);
  }

  // Mattress & soft folded duvet
  const mattress = new THREE.Mesh(
    createRoundedSlab(w * 0.84, 0.24, d * 0.84, 0.08, 0.035),
    duvetMat
  );
  mattress.position.set(0, baseH + 0.14, 0.06);
  group.add(mattress);

  const throwBlanket = new THREE.Mesh(
    createRoundedSlab(w * 0.86, 0.06, d * 0.34, 0.05, 0.02),
    new THREE.MeshStandardMaterial({
      map: createProceduralTexture("fabric", "#B8A692"),
      roughness: 0.94,
    })
  );
  throwBlanket.position.set(0, baseH + 0.26, d * 0.25);
  group.add(throwBlanket);

  // 2 Crisp sleeping pillows
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(createRoundedSlab(0.68, 0.16, 0.42, 0.07, 0.035), duvetMat);
    p.position.set(sx * 0.42, baseH + 0.31, -d * 0.25);
    p.rotation.x = 0.18;
    group.add(p);
  }

  // Floating walnut nightstands on wings
  for (const sx of [-1, 1]) {
    const ns = new THREE.Mesh(createRoundedSlab(0.46, 0.16, 0.38, 0.03, 0.008), walnutMat);
    ns.position.set(sx * (w * 0.58), 0.36, -d / 2 + 0.33);
    group.add(ns);
  }

  enableShadows(group);
  return group;
}

function buildLumaLamp(w: number, _d: number, h: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const brassMat = new THREE.MeshStandardMaterial({
    color: swatchHex,
    roughness: 0.28,
    metalness: 0.82,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: createProceduralTexture("stone", "#D8CFC2"),
    roughness: 0.65,
  });
  const alabasterMat = new THREE.MeshStandardMaterial({
    color: "#FFF7EA",
    emissive: "#F2C78E",
    emissiveIntensity: 0.42,
    roughness: 0.35,
    metalness: 0.02,
  });

  // Heavy travertine weighted base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.09, 28), stoneMat);
  base.position.set(-w * 0.32, 0.045, 0);
  group.add(base);

  // Sweeping brushed brass arched stem
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-w * 0.32, 0.09, 0),
    new THREE.Vector3(-w * 0.32, h * 0.66, 0),
    new THREE.Vector3(-w * 0.18, h * 0.94, 0),
    new THREE.Vector3(w * 0.12, h * 0.99, 0),
    new THREE.Vector3(w * 0.34, h * 0.89, 0),
  ]);
  const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.015, 12, false), brassMat);
  group.add(stem);

  // Spanish alabaster glowing dome shade
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
    alabasterMat
  );
  dome.position.set(w * 0.34, h * 0.89 - 0.18, 0);
  group.add(dome);

  // Brass cap finial
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.05, 0.05, 16), brassMat);
  cap.position.set(w * 0.34, h * 0.89 - 0.02, 0);
  group.add(cap);

  // Subtle warm 2700K pool light
  const bulb = new THREE.PointLight("#FFD8A8", 1.2, 3.2);
  bulb.position.set(w * 0.34, h * 0.89 - 0.24, 0);
  group.add(bulb);

  enableShadows(group);
  return group;
}

function buildKoraRug(w: number, d: number, swatchHex: string): THREE.Group {
  const group = new THREE.Group();
  const rugTex = createProceduralTexture("rug", swatchHex);
  rugTex.repeat.set(5, 7);
  const rugMat = new THREE.MeshStandardMaterial({
    map: rugTex,
    roughness: 0.98,
    metalness: 0,
  });
  const slab = new THREE.Mesh(createRoundedSlab(w, 0.026, d, 0.06, 0.008), rugMat);
  slab.position.y = 0.013;
  group.add(slab);
  enableShadows(group);
  return group;
}

/**
 * Builds the complete grounded 3D architectural assembly for any Atelier Maren product:
 * - Sculpted PBR 3D mesh scaled to true real-world meters
 * - Soft ambient-occlusion floor contact shadow
 * - Toggleable architectural floor blueprint outline
 */
export function createFurnitureAssembly(
  product: Product,
  swatchHex: string,
  showBlueprint = true
): {
  root: THREE.Group;
  blueprintGroup: THREE.Group;
} {
  const root = new THREE.Group();
  const w = product.dimensions.width / 100;
  const d = product.dimensions.depth / 100;
  const h = product.dimensions.height / 100;

  let meshGroup: THREE.Group;
  switch (product.id) {
    case "sora-sofa":
      meshGroup = buildSoraSofa(w, d, h, swatchHex);
      break;
    case "arden-table":
      meshGroup = buildArdenTable(w, d, h, swatchHex);
      break;
    case "vela-armchair":
      meshGroup = buildVelaArmchair(w, d, h, swatchHex);
      break;
    case "monolit-table":
      meshGroup = buildMonolitTable(w, d, h, swatchHex);
      break;
    case "flute-console":
      meshGroup = buildFluteConsole(w, d, h, swatchHex);
      break;
    case "solis-bed":
      meshGroup = buildSolisBed(w, d, h, swatchHex);
      break;
    case "luma-lamp":
      meshGroup = buildLumaLamp(w, d, h, swatchHex);
      break;
    case "kora-rug":
      meshGroup = buildKoraRug(w, d, swatchHex);
      break;
    default:
      meshGroup = buildSoraSofa(w, d, h, swatchHex);
  }
  root.add(meshGroup);

  // Soft Ambient-Occlusion Floor Contact Shadow
  const aoTex = createProceduralTexture("shadow");
  const aoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 1.38, d * 1.38),
    new THREE.MeshBasicMaterial({
      map: aoTex,
      transparent: true,
      opacity: product.id === "kora-rug" ? 0.25 : 0.72,
      depthWrite: false,
    })
  );
  aoPlane.rotation.x = -Math.PI / 2;
  aoPlane.position.y = 0.002;
  root.add(aoPlane);

  // Toggleable Architectural Floor Blueprint Footprint Outline
  const blueprintGroup = new THREE.Group();
  const hw = w / 2 + 0.05;
  const hd = d / 2 + 0.05;
  const pts = [
    new THREE.Vector3(-hw, 0.006, -hd),
    new THREE.Vector3(hw, 0.006, -hd),
    new THREE.Vector3(hw, 0.006, hd),
    new THREE.Vector3(-hw, 0.006, hd),
    new THREE.Vector3(-hw, 0.006, -hd),
  ];
  const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const lineMat = new THREE.LineBasicMaterial({
    color: "#E0B38E",
    transparent: true,
    opacity: 0.85,
  });
  blueprintGroup.add(new THREE.Line(lineGeo, lineMat));

  // Corner L-brackets
  const tick = Math.min(0.18, Math.min(w, d) * 0.25);
  const cornerMat = new THREE.LineBasicMaterial({ color: "#F6F4F0", transparent: true, opacity: 0.95 });
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  corners.forEach(([sx, sz]) => {
    const cx = sx * (hw + 0.04);
    const cz = sz * (hd + 0.04);
    const cPts = [
      new THREE.Vector3(cx - sx * tick, 0.008, cz),
      new THREE.Vector3(cx, 0.008, cz),
      new THREE.Vector3(cx, 0.008, cz - sz * tick),
    ];
    blueprintGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cPts), cornerMat));
  });

  blueprintGroup.visible = showBlueprint;
  root.add(blueprintGroup);

  return { root, blueprintGroup };
}

export function disposeObject3D(object: THREE.Object3D) {
  object.traverse((child) => {
    if ((child as THREE.Mesh).isMesh || (child as THREE.Line).isLine) {
      const obj = child as THREE.Mesh;
      obj.geometry?.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => m.dispose());
      } else if (mat) {
        mat.dispose();
      }
    }
  });
}
