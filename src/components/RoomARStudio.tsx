import { useEffect, useRef, useState, useCallback, ChangeEvent } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Camera,
  ImagePlus,
  Home,
  RotateCw,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Sparkles,
  Check,
  Download,
  SwitchCamera,
  ChevronDown,
  ChevronUp,
  BookmarkPlus,
  Move,
} from "lucide-react";
import { PRODUCTS, formatPrice } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";
import { createFurnitureAssembly, disposeObject3D } from "../lib/furniture3d";

type BackgroundMode = "camera" | "photo" | "demo";

const CORNER_PRESETS = [
  { label: "Düz", deg: 0 },
  { label: "Sağ Köşe", deg: 35 },
  { label: "Sol Köşe", deg: -35 },
  { label: "Yan", deg: 90 },
];

export default function RoomARStudio() {
  const { arTarget, closeARStudio, addSelection, showToast } = useAtelier();

  const initialProduct =
    PRODUCTS.find((p) => p.id === arTarget?.productId) ?? PRODUCTS[0];

  const [activeProductId, setActiveProductId] = useState(initialProduct.id);
  const [swatchIdx, setSwatchIdx] = useState(arTarget?.swatchIndex ?? 0);
  const [bgMode, setBgMode] = useState<BackgroundMode>("camera");
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const [cameraStatus, setCameraStatus] = useState<"loading" | "active" | "error">("loading");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);

  // Spatial transform state
  const [rotDeg, setRotDeg] = useState(24);
  const [scaleFactor, setScaleFactor] = useState(1.0);
  const [pitchDeg, setPitchDeg] = useState(22);
  const [posOffset, setPosOffset] = useState({ x: 0, y: -0.18 });
  const [showBlueprint, setShowBlueprint] = useState(true);
  const [cornerIdx, setCornerIdx] = useState(1);

  // UI state
  const [dockTab, setDockTab] = useState<"catalog" | "controls">("catalog");
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [flashActive, setFlashActive] = useState(false);

  // Sync product when arTarget changes
  useEffect(() => {
    if (!arTarget) return;
    const found = PRODUCTS.find((p) => p.id === arTarget.productId) ?? PRODUCTS[0];
    setActiveProductId(found.id);
    setSwatchIdx(arTarget.swatchIndex ?? 0);
  }, [arTarget]);

  const product = PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[0];
  const activeSwatch = product.swatches[swatchIdx] ?? product.swatches[0];
  const finalPrice = product.price + (activeSwatch.priceDelta ?? 0);

  // DOM & Three.js refs
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const photoImgRef = useRef<HTMLImageElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const camera3DRef = useRef<THREE.PerspectiveCamera | null>(null);
  const anchorGroupRef = useRef<THREE.Group | null>(null);
  const furnitureGroupRef = useRef<THREE.Group | null>(null);
  const blueprintGroupRef = useRef<THREE.Group | null>(null);

  // Mutable live transform ref for 60fps render loop without re-creating scene
  const productSpanRef = useRef(
    Math.max(product.dimensions.width, product.dimensions.depth, product.dimensions.height) / 100
  );

  useEffect(() => {
    productSpanRef.current =
      Math.max(product.dimensions.width, product.dimensions.depth, product.dimensions.height) / 100;
  }, [product]);

  const transformRef = useRef({
    rotDeg,
    scaleFactor,
    pitchDeg,
    x: posOffset.x,
    y: posOffset.y,
  });

  useEffect(() => {
    transformRef.current = {
      rotDeg,
      scaleFactor,
      pitchDeg,
      x: posOffset.x,
      y: posOffset.y,
    };
  }, [rotDeg, scaleFactor, pitchDeg, posOffset]);

  // Auto-hide gesture hint after 5.5s
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 5500);
    return () => clearTimeout(t);
  }, []);

  // Lock background scroll while AR studio is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Start / stop live rear camera
  useEffect(() => {
    if (bgMode !== "camera") {
      setCameraStatus("loading");
      return;
    }

    let cancelled = false;
    let activeStream: MediaStream | null = null;

    async function startCamera() {
      setCameraStatus("loading");
      setCameraError(null);

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!cancelled) {
          setCameraStatus("error");
          setCameraError(
            "Bu tarayıcıda canlı kamera erişimi desteklenmiyor (HTTPS gerekir). Oda fotoğrafı yükleyebilir veya örnek salonda deneyebilirsiniz."
          );
        }
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: facingMode },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((tr) => tr.stop());
          return;
        }

        activeStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setCameraStatus("active");
      } catch (err) {
        if (cancelled) return;
        setCameraStatus("error");
        const message =
          err instanceof Error && err.name === "NotAllowedError"
            ? "Kamera izni verilmedi. Tarayıcı ayarlarından izin verebilir veya odanızın fotoğrafını yükleyebilirsiniz."
            : "Arka kamera başlatılamadı. Odanızın fotoğrafını yükleyebilir ya da örnek salonda deneyebilirsiniz.";
        setCameraError(message);
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      if (activeStream) {
        activeStream.getTracks().forEach((tr) => tr.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [bgMode, facingMode]);

  // Initialize Three.js transparent AR WebGL scene once
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 40);
    camera.position.set(0, 1.55, 3.85);
    camera.lookAt(0, 0.42, 0);
    camera3DRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Warm architectural 3-point lighting matching natural Turkish sunlit interiors
    const hemiLight = new THREE.HemisphereLight("#FFF9F0", "#8B7D6E", 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#FFF4E4", 1.65);
    keyLight.position.set(3.2, 5.4, 3.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    const d = 3.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#E5DFD6", 0.55);
    rimLight.position.set(-3.5, 2.5, -2.5);
    scene.add(rimLight);

    // Shadow-catching invisible floor plane
    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.28 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = 0;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // Anchor group that moves/rotates/scales smoothly
    const anchor = new THREE.Group();
    scene.add(anchor);
    anchorGroupRef.current = anchor;

    // Resize observer
    const onResize = () => {
      if (!host || !rendererRef.current || !camera3DRef.current) return;
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      camera3DRef.current.aspect = w / h;
      camera3DRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Smooth interpolated render loop
    let rafId = 0;
    let curX = transformRef.current.x;
    let curY = transformRef.current.y;
    let curRot = (transformRef.current.rotDeg * Math.PI) / 180;
    let curScale = transformRef.current.scaleFactor;
    let curPitch = (transformRef.current.pitchDeg * Math.PI) / 180;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = transformRef.current;
      const targetRot = (t.rotDeg * Math.PI) / 180;
      const targetPitch = (t.pitchDeg * Math.PI) / 180;

      // Subtle spring-like smoothing
      curX += (t.x - curX) * 0.22;
      curY += (t.y - curY) * 0.22;
      curRot += (targetRot - curRot) * 0.22;
      curScale += (t.scaleFactor - curScale) * 0.2;
      curPitch += (targetPitch - curPitch) * 0.18;

      // Aspect-aware camera distance so full furniture piece + floor outline fits comfortably on portrait mobile AND desktop
      const aspectComp = camera.aspect < 1 ? 1 / Math.max(camera.aspect, 0.44) : 1;
      const baseSpan = Math.max(productSpanRef.current, 1.5);
      const baseDist = Math.max(4.4, baseSpan * 1.88 * aspectComp);
      const dist = baseDist / Math.max(0.45, curScale);
      const camY = Math.sin(curPitch) * dist + 0.35;
      const camZ = Math.cos(curPitch) * dist;
      camera.position.set(0, camY, camZ);
      camera.lookAt(0, 0.25, 0);

      // Move anchor along screen floor plane
      anchor.position.set(curX * (dist * 0.3), 0, -curY * (dist * 0.38));
      anchor.rotation.y = curRot;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (furnitureGroupRef.current) {
        disposeObject3D(furnitureGroupRef.current);
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Swap 3D furniture assembly whenever product or swatch changes
  useEffect(() => {
    const anchor = anchorGroupRef.current;
    if (!anchor) return;

    if (furnitureGroupRef.current) {
      anchor.remove(furnitureGroupRef.current);
      disposeObject3D(furnitureGroupRef.current);
      furnitureGroupRef.current = null;
      blueprintGroupRef.current = null;
    }

    const { root, blueprintGroup } = createFurnitureAssembly(
      product,
      activeSwatch.hex,
      showBlueprint
    );

    // Normalize camera comfort scale slightly for very compact pieces like armchair/lamp
    anchor.add(root);
    furnitureGroupRef.current = root;
    blueprintGroupRef.current = blueprintGroup;
  }, [product, activeSwatch.hex]);

  // Toggle blueprint floor guides without rebuilding geometry
  useEffect(() => {
    if (blueprintGroupRef.current) {
      blueprintGroupRef.current.visible = showBlueprint;
    }
  }, [showBlueprint]);

  // Unified Multi-Touch & Mouse Gestures (1-finger drag, 2-finger pinch + twist)
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gestureRef = useRef<{
    lastDist: number;
    lastAngle: number;
    lastMidX: number;
    lastMidY: number;
  } | null>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setShowHint(false);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pts = Array.from(pointersRef.current.values());
    if (pts.length === 2) {
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      gestureRef.current = {
        lastDist: Math.hypot(dx, dy),
        lastAngle: Math.atan2(dy, dx),
        lastMidX: (pts[0].x + pts[1].x) / 2,
        lastMidY: (pts[0].y + pts[1].y) / 2,
      };
    } else if (pts.length === 1) {
      gestureRef.current = {
        lastDist: 0,
        lastAngle: 0,
        lastMidX: pts[0].x,
        lastMidY: pts[0].y,
      };
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = Array.from(pointersRef.current.values());
    const stageW = stageRef.current?.clientWidth || window.innerWidth;
    const stageH = stageRef.current?.clientHeight || window.innerHeight;

    if (pts.length === 1 && gestureRef.current) {
      const dx = (pts[0].x - gestureRef.current.lastMidX) / stageW;
      const dy = (pts[0].y - gestureRef.current.lastMidY) / stageH;
      gestureRef.current.lastMidX = pts[0].x;
      gestureRef.current.lastMidY = pts[0].y;

      setPosOffset((prev) => ({
        x: Math.max(-1.6, Math.min(1.6, prev.x + dx * 2.2)),
        y: Math.max(-1.2, Math.min(1.0, prev.y - dy * 2.1)),
      }));
    } else if (pts.length === 2 && gestureRef.current) {
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      if (gestureRef.current.lastDist > 0) {
        const ratio = dist / gestureRef.current.lastDist;
        setScaleFactor((prev) => Math.max(0.45, Math.min(1.9, prev * ratio)));
      }

      let deltaAngle = angle - gestureRef.current.lastAngle;
      if (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
      if (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
      setRotDeg((prev) => (prev - (deltaAngle * 180) / Math.PI + 360) % 360);

      gestureRef.current.lastDist = dist;
      gestureRef.current.lastAngle = angle;
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    const pts = Array.from(pointersRef.current.values());
    if (pts.length === 1) {
      gestureRef.current = {
        lastDist: 0,
        lastAngle: 0,
        lastMidX: pts[0].x,
        lastMidY: pts[0].y,
      };
    } else {
      gestureRef.current = null;
    }
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    setScaleFactor((prev) => Math.max(0.45, Math.min(1.9, prev - e.deltaY * 0.001)));
  }, []);

  // Room Photo Upload Handler
  function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomPhotoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setBgMode("photo");
    showToast("Oda fotoğrafınız yüklendi — mobilyayı köşeye sürükleyebilirsiniz.");
  }

  // Cycle Corner Presets
  function handleCycleCorner() {
    const next = (cornerIdx + 1) % CORNER_PRESETS.length;
    setCornerIdx(next);
    const preset = CORNER_PRESETS[next];
    setRotDeg((preset.deg + 360) % 360);
    showToast(`Yerleşim açısı: ${preset.label} (${preset.deg}°)`);
  }

  function handleReset() {
    setPosOffset({ x: 0, y: -0.18 });
    setRotDeg(24);
    setScaleFactor(1.0);
    setPitchDeg(22);
    showToast("Mobilya konumu sıfırlandı.");
  }

  // Composite Live Camera/Photo + 3D WebGL Snapshot Capture
  async function handleCaptureSnapshot() {
    const renderer = rendererRef.current;
    const stage = stageRef.current;
    if (!renderer || !stage) return;

    setFlashActive(true);
    setTimeout(() => setFlashActive(false), 260);

    const outW = stage.clientWidth * 2;
    const outH = stage.clientHeight * 2;
    const outCanvas = document.createElement("canvas");
    outCanvas.width = outW;
    outCanvas.height = outH;
    const ctx = outCanvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#1C1917";
    ctx.fillRect(0, 0, outW, outH);

    // Helper for object-cover draw
    const drawCover = (
      source: HTMLVideoElement | HTMLImageElement,
      srcW: number,
      srcH: number
    ) => {
      if (!srcW || !srcH) return;
      const scale = Math.max(outW / srcW, outH / srcH);
      const dw = srcW * scale;
      const dh = srcH * scale;
      const dx = (outW - dw) / 2;
      const dy = (outH - dh) / 2;
      ctx.drawImage(source, dx, dy, dw, dh);
    };

    try {
      if (bgMode === "camera" && videoRef.current && videoRef.current.videoWidth > 0) {
        drawCover(videoRef.current, videoRef.current.videoWidth, videoRef.current.videoHeight);
      } else if (photoImgRef.current && photoImgRef.current.naturalWidth > 0) {
        drawCover(
          photoImgRef.current,
          photoImgRef.current.naturalWidth,
          photoImgRef.current.naturalHeight
        );
      }
    } catch {
      // Cross-origin fallback safe guard
    }

    // Draw WebGL transparent 3D furniture layer
    ctx.drawImage(renderer.domElement, 0, 0, outW, outH);

    // Architectural watermark badge at bottom-left
    const pad = 36;
    const badgeH = 92;
    const badgeW = 540;
    ctx.fillStyle = "rgba(28, 25, 23, 0.78)";
    ctx.beginPath();
    ctx.roundRect(pad, outH - badgeH - pad, badgeW, badgeH, 20);
    ctx.fill();

    ctx.fillStyle = "#C89D7C";
    ctx.font = "600 18px sans-serif";
    ctx.fillText("ATELIER MAREN • ODAMDA GÖR (AR)", pad + 24, outH - badgeH - pad + 34);

    ctx.fillStyle = "#F6F4F0";
    ctx.font = "600 26px Georgia, serif";
    ctx.fillText(
      `${product.name}  •  ${product.dimensions.width}×${product.dimensions.depth} cm`,
      pad + 24,
      outH - badgeH - pad + 70
    );

    const blob = await new Promise<Blob | null>((resolve) =>
      outCanvas.toBlob(resolve, "image/png", 0.95)
    );
    if (!blob) return;

    const fileName = `atelier-maren-${product.slug}-odamda-gor.png`;
    const file = new File([blob], fileName, { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: `Atelier Maren — ${product.name}`,
          text: `${product.name} (${activeSwatch.name}) evimdeki önizleme`,
          files: [file],
        });
        return;
      } catch {
        // Fallback to download if user dismissed share sheet
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Oda önizleme fotoğrafı cihazınıza kaydedildi.");
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 h-dvh w-full max-w-full overflow-hidden bg-[#141210] text-[#F6F4F0] select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Maren Odamda Gör AR Stüdyosu"
    >
      {/* Hidden room photo uploader */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />

      {/* INTERACTIVE FULL-SCREEN VIEWPORT */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className="relative h-full w-full touch-none cursor-grab active:cursor-grabbing"
      >
        {/* Background Layer 1: Live Mobile Rear Camera */}
        {bgMode === "camera" && (
          <video
            ref={videoRef}
            playsInline
            muted
            autoPlay
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              cameraStatus === "active" ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Background Layer 2: User Room Photo, Demo Living Room, or Soft Studio Backdrop while camera boots */}
        {(bgMode === "photo" ||
          bgMode === "demo" ||
          (bgMode === "camera" && cameraStatus !== "active")) && (
          <img
            ref={photoImgRef}
            src={bgMode === "photo" && customPhotoUrl ? customPhotoUrl : "/images/room-interactive.jpg"}
            alt="Oda arka planı"
            className={`absolute inset-0 h-full w-full object-cover ${
              bgMode === "camera" && cameraStatus !== "active" ? "opacity-75" : ""
            }`}
          />
        )}

        {/* Subtle Architectural Corner Viewfinder Guides */}
        <div className="pointer-events-none absolute inset-5 sm:inset-8">
          <div className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-[#F6F4F0]/40 rounded-tl-md" />
          <div className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-[#F6F4F0]/40 rounded-tr-md" />
          <div className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-[#F6F4F0]/40 rounded-bl-md" />
          <div className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-[#F6F4F0]/40 rounded-br-md" />
        </div>

        {/* Layer 3: Real-Time Transparent Three.js 3D Furniture Canvas */}
        <div ref={canvasHostRef} className="absolute inset-0 h-full w-full" />

        {/* Snapshot Camera Shutter Flash */}
        <AnimatePresence>
          {flashActive && (
            <motion.div
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute inset-0 bg-white z-30"
            />
          )}
        </AnimatePresence>

        {/* Camera Loading / Error Overlay Banner (Non-blocking — 3D stays usable!) */}
        {bgMode === "camera" && cameraStatus === "error" && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute left-1/2 top-24 z-20 w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-[#C89D7C]/35 bg-[#1C1917]/90 p-4 backdrop-blur-xl shadow-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C89D7C]">
              Kamera Bağlantısı Bekleniyor
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E7E2D8]">{cameraError}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#9A6B4C] px-3.5 text-xs font-medium text-white cursor-pointer hover:bg-[#B27E5B]"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Oda Fotoğrafı Yükle</span>
              </button>
              <button
                type="button"
                onClick={() => setBgMode("demo")}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 text-xs font-medium text-white cursor-pointer hover:bg-white/20"
              >
                <Home className="h-3.5 w-3.5" />
                <span>Örnek Salonda Dene</span>
              </button>
            </div>
          </div>
        )}

        {/* First-Use Gesture Hint Pill */}
        <AnimatePresence>
          {showHint && cameraStatus !== "error" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pointer-events-none absolute left-1/2 top-24 z-10 max-w-[calc(100%-32px)] -translate-x-1/2 rounded-full border border-white/15 bg-[#1C1917]/80 px-3.5 py-2 text-center text-[11px] font-medium text-[#F6F4F0] backdrop-blur-md shadow-lg flex items-center gap-2"
            >
              <Move className="h-3.5 w-3.5 shrink-0 text-[#C89D7C]" />
              <span className="truncate">Sürükleyin • İki parmakla döndürün & ölçekleyin</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* TOP HUD BAR */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-2 bg-gradient-to-b from-[#141210]/85 via-[#141210]/40 to-transparent px-4 pb-6 pt-4 sm:px-6">
        <div className="pointer-events-auto min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C89D7C]/35 bg-[#1C1917]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C89D7C] backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            <span>Odamda Gör • 3D AR</span>
          </div>
          <h2 className="mt-1.5 truncate font-editorial text-xl sm:text-2xl font-medium text-white drop-shadow">
            {product.name}
          </h2>
          <p className="text-[11px] text-[#D6CFC3]">
            {activeSwatch.name} • {product.dimensions.width}×{product.dimensions.depth}×
            {product.dimensions.height} cm
          </p>
        </div>

        {/* Mode Switcher + Close */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden sm:flex items-center rounded-full border border-white/15 bg-[#1C1917]/75 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setBgMode("camera")}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium transition cursor-pointer ${
                bgMode === "camera"
                  ? "bg-[#F6F4F0] text-[#1C1917]"
                  : "text-[#D6CFC3] hover:text-white"
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Kamera</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium transition cursor-pointer ${
                bgMode === "photo"
                  ? "bg-[#F6F4F0] text-[#1C1917]"
                  : "text-[#D6CFC3] hover:text-white"
              }`}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span>Fotoğrafım</span>
            </button>
            <button
              type="button"
              onClick={() => setBgMode("demo")}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium transition cursor-pointer ${
                bgMode === "demo"
                  ? "bg-[#F6F4F0] text-[#1C1917]"
                  : "text-[#D6CFC3] hover:text-white"
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span>Örnek Oda</span>
            </button>
          </div>

          <button
            type="button"
            onClick={closeARStudio}
            aria-label="AR Stüdyosunu kapat"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#1C1917]/80 text-white backdrop-blur-md transition hover:bg-white hover:text-[#1C1917] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* RIGHT FLOATING QUICK ACTION RAIL */}
      <div className="fixed right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2.5 sm:right-5">
        <button
          type="button"
          onClick={handleCaptureSnapshot}
          title="Fotoğraf Çek & Kaydet"
          aria-label="Fotoğraf Çek ve Kaydet"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C89D7C]/60 bg-[#9A6B4C] text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#B27E5B] cursor-pointer"
        >
          <Download className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleCycleCorner}
          title="Köşe Açısı Değiştir"
          aria-label="Köşe Açısı Değiştir"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1C1917]/75 text-[#F6F4F0] backdrop-blur-md transition hover:border-[#C89D7C] hover:text-[#C89D7C] cursor-pointer"
        >
          <RotateCw className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setShowBlueprint((v) => !v)}
          title="Zemin Ölçü Çizgisi"
          aria-label="Zemin Ölçü Çizgisini Aç veya Kapat"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition cursor-pointer ${
            showBlueprint
              ? "border-[#C89D7C] bg-[#C89D7C]/25 text-[#F6F4F0]"
              : "border-white/15 bg-[#1C1917]/75 text-[#A8A29E]"
          }`}
        >
          <Ruler className="h-4 w-4" />
        </button>

        {bgMode === "camera" && (
          <button
            type="button"
            onClick={() => setFacingMode((m) => (m === "environment" ? "user" : "environment"))}
            title="Kamerayı Çevir"
            aria-label="Ön veya arka kameraya geç"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1C1917]/75 text-[#F6F4F0] backdrop-blur-md transition hover:border-[#C89D7C] cursor-pointer"
          >
            <SwitchCamera className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Oda Fotoğrafı Seç"
          aria-label="Oda fotoğrafı yükle"
          className="inline-flex sm:hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1C1917]/75 text-[#F6F4F0] backdrop-blur-md transition hover:border-[#C89D7C] cursor-pointer"
        >
          <ImagePlus className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleReset}
          title="Konumu Sıfırla"
          aria-label="Konumu sıfırla"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1C1917]/75 text-[#D6CFC3] backdrop-blur-md transition hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* BOTTOM GLASS CONTROL DOCK */}
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-2xl px-3 pb-3 sm:px-4 sm:pb-5">
        <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#1C1917]/84 shadow-2xl backdrop-blur-xl">
          {/* Dock Header Bar */}
          <div className="flex items-center justify-between gap-1.5 border-b border-white/10 px-3 py-2 sm:px-4 sm:py-2.5">
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setDockCollapsed(false);
                  setDockTab("catalog");
                }}
                className={`rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] font-medium whitespace-nowrap transition cursor-pointer ${
                  !dockCollapsed && dockTab === "catalog"
                    ? "bg-[#F6F4F0] text-[#1C1917]"
                    : "text-[#D6CFC3] hover:text-white"
                }`}
              >
                Mobilya
              </button>
              <button
                type="button"
                onClick={() => {
                  setDockCollapsed(false);
                  setDockTab("controls");
                }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] font-medium whitespace-nowrap transition cursor-pointer ${
                  !dockCollapsed && dockTab === "controls"
                    ? "bg-[#F6F4F0] text-[#1C1917]"
                    : "text-[#D6CFC3] hover:text-white"
                }`}
              >
                <SlidersHorizontal className="h-3 w-3" />
                <span>Açı & Ölçek</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  addSelection({
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    swatchName: activeSwatch.name,
                    image: activeSwatch.image,
                    price: finalPrice,
                    dimensions: `${product.dimensions.width}×${product.dimensions.depth}×${product.dimensions.height} cm`,
                  })
                }
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#9A6B4C] px-3 text-[11px] font-semibold text-white whitespace-nowrap transition hover:bg-[#B27E5B] cursor-pointer"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Seçkime Ekle</span>
              </button>
              <button
                type="button"
                onClick={() => setDockCollapsed((c) => !c)}
                aria-label={dockCollapsed ? "Paneli genişlet" : "Paneli küçült"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#D6CFC3] hover:text-white cursor-pointer"
              >
                {dockCollapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {!dockCollapsed && (
            <div className="px-4 py-3.5">
              {dockTab === "catalog" ? (
                <div className="space-y-3">
                  {/* Live Swatch Picker + Price */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#A8A29E]">Doku:</span>
                      {product.swatches.map((sw, idx) => {
                        const isSelected = idx === swatchIdx;
                        return (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => setSwatchIdx(idx)}
                            title={sw.name}
                            aria-label={sw.name}
                            className={`flex h-7 w-7 items-center justify-center rounded-full border transition cursor-pointer ${
                              isSelected
                                ? "scale-110 border-white ring-2 ring-[#C89D7C]"
                                : "border-white/25 hover:scale-105"
                            }`}
                            style={{ backgroundColor: sw.hex }}
                          >
                            {isSelected && <Check className="h-3.5 w-3.5 text-[#1C1917]" />}
                          </button>
                        );
                      })}
                      <span className="hidden sm:inline text-xs text-[#E7E2D8] ml-1">
                        {activeSwatch.name}
                      </span>
                    </div>
                    <span className="font-editorial text-lg font-semibold text-[#F6F4F0]">
                      {formatPrice(finalPrice)}
                    </span>
                  </div>

                  {/* Horizontal Product Switcher */}
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {PRODUCTS.map((item) => {
                      const active = item.id === product.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActiveProductId(item.id);
                            setSwatchIdx(0);
                          }}
                          className={`flex shrink-0 items-center gap-2.5 rounded-2xl border p-1.5 pr-3 text-left transition cursor-pointer ${
                            active
                              ? "border-[#C89D7C] bg-white/15"
                              : "border-white/10 bg-white/5 hover:bg-white/10"
                          }`}
                        >
                          <img
                            src={item.swatches[0].image}
                            alt={item.name}
                            className="h-10 w-10 rounded-xl object-cover"
                          />
                          <div>
                            <p className="text-xs font-medium text-white whitespace-nowrap">
                              {item.name.split(" ").slice(0, 2).join(" ")}
                            </p>
                            <p className="text-[10px] text-[#C8B9A6]">
                              {item.dimensions.width}×{item.dimensions.depth} cm
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {/* Corner Presets */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#C8B9A6]">Köşe Hizalama</span>
                    <div className="flex gap-1.5">
                      {CORNER_PRESETS.map((preset, i) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setCornerIdx(i);
                            setRotDeg((preset.deg + 360) % 360);
                          }}
                          className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-[10px] font-medium text-[#F6F4F0] hover:border-[#C89D7C] cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Precision Sliders */}
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#D6CFC3]">
                        <span>Döndür</span>
                        <span>{Math.round(rotDeg)}°</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={360}
                        value={Math.round(rotDeg)}
                        onChange={(e) => setRotDeg(Number(e.target.value))}
                        className="w-full accent-[#C89D7C]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#D6CFC3]">
                        <span>Boyut / Mesafe</span>
                        <span>{Math.round(scaleFactor * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={45}
                        max={190}
                        value={Math.round(scaleFactor * 100)}
                        onChange={(e) => setScaleFactor(Number(e.target.value) / 100)}
                        className="w-full accent-[#C89D7C]"
                      />
                    </label>

                    <label className="block space-y-1">
                      <div className="flex justify-between text-[11px] text-[#D6CFC3]">
                        <span>Zemin Açısı</span>
                        <span>{Math.round(pitchDeg)}°</span>
                      </div>
                      <input
                        type="range"
                        min={8}
                        max={48}
                        value={Math.round(pitchDeg)}
                        onChange={(e) => setPitchDeg(Number(e.target.value))}
                        className="w-full accent-[#C89D7C]"
                      />
                    </label>
                  </div>

                  {/* Mobile Background Mode Switcher */}
                  <div className="flex sm:hidden items-center justify-between gap-2 pt-1 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setBgMode("camera")}
                      className={`flex-1 rounded-full py-1.5 text-[11px] font-medium ${
                        bgMode === "camera" ? "bg-[#F6F4F0] text-[#1C1917]" : "bg-white/10 text-white"
                      }`}
                    >
                      Canlı Kamera
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className={`flex-1 rounded-full py-1.5 text-[11px] font-medium ${
                        bgMode === "photo" ? "bg-[#F6F4F0] text-[#1C1917]" : "bg-white/10 text-white"
                      }`}
                    >
                      Fotoğrafım
                    </button>
                    <button
                      type="button"
                      onClick={() => setBgMode("demo")}
                      className={`flex-1 rounded-full py-1.5 text-[11px] font-medium ${
                        bgMode === "demo" ? "bg-[#F6F4F0] text-[#1C1917]" : "bg-white/10 text-white"
                      }`}
                    >
                      Örnek Oda
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
