import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus, Ruler, Clock, Sparkles } from "lucide-react";
import { MEDIA, PRODUCTS, ROOM_HOTSPOTS, formatPrice } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";

export function ShopTheRoom() {
  const [activeId, setActiveId] = useState<string>(ROOM_HOTSPOTS[0].id);
  const { addSelection, openBespokeDrawer } = useAtelier();

  const activeHotspot = ROOM_HOTSPOTS.find((h) => h.id === activeId) ?? ROOM_HOTSPOTS[0];
  const activeProduct =
    PRODUCTS.find((p) => p.slug === activeHotspot.productSlug) ?? PRODUCTS[0];
  const defaultSwatch = activeProduct.swatches[0];

  return (
    <section className="py-20 lg:py-28 bg-[#ECE8E1]/65 border-y border-[#1C1917]/8">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>İnteraktif Mekân Kürasyonu</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
              Mekânın İçinden Tek Tıkla Keşfedin
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Salon kompozisyonundaki herhangi bir noktaya dokunun; ölçü, malzeme ve teslimat
              bilgisini anında inceleyip kendi seçkinize ekleyin.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROOM_HOTSPOTS.map((hs) => {
              const isSelected = hs.id === activeId;
              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => setActiveId(hs.id)}
                  className={`h-9 rounded-full px-4 text-xs font-medium transition cursor-pointer ${
                    isSelected
                      ? "bg-[#1C1917] text-[#F6F4F0]"
                      : "border border-[#1C1917]/15 bg-white/70 text-[#57534E] hover:border-[#9A6B4C]/50 hover:text-[#1C1917]"
                  }`}
                >
                  {hs.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage + Curation Card */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Panoramic Room Canvas — strictly 16:9 w-full so pins stay aligned and never overflow into right column */}
          <div className="relative w-full min-w-0 overflow-hidden rounded-[24px] border border-[#1C1917]/10 bg-[#E2DDD4] shadow-xl lg:col-span-8 aspect-[16/9]">
            <img
              src={MEDIA.roomInteractive}
              alt="Atelier Maren küratörlü salon kompozisyonu"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1917]/25 via-transparent to-transparent" />

            {/* Interactive Hotspots */}
            {ROOM_HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`${spot.label} detayını göster`}
                  aria-pressed={isActive}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                >
                  {/* Animated Pulse Ring */}
                  <span
                    className={`absolute inset-0 rounded-full ${
                      isActive
                        ? "bg-[#9A6B4C]/60 hotspot-ring"
                        : "bg-white/60 group-hover:scale-150 transition-transform"
                    }`}
                  />
                  {/* Core Pin */}
                  <span
                    className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-white bg-[#1C1917] text-white"
                        : "border-white/80 bg-white/85 text-[#1C1917] hover:scale-110 hover:bg-[#1C1917] hover:text-white"
                    }`}
                  >
                    <Plus
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isActive ? "rotate-45" : ""
                      }`}
                    />
                  </span>

                  {/* Floating Label Pill on Desktop */}
                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium shadow-md backdrop-blur-md transition sm:block ${
                      isActive
                        ? "bg-[#1C1917]/95 text-[#F6F4F0] opacity-100"
                        : "bg-white/90 text-[#1C1917] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {spot.label}
                  </span>
                </button>
              );
            })}

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 hidden rounded-full bg-[#1C1917]/75 px-4 py-1.5 text-[11px] text-[#F6F4F0] backdrop-blur-md sm:block">
              Konsept 04 • Nişantaşı Doğal Taş & Bukle Salon
            </div>
          </div>

          {/* Right Detail Curation Card */}
          <div className="flex w-full min-w-0 flex-col justify-between rounded-[24px] border border-[#1C1917]/10 bg-[#F6F4F0] p-6 sm:p-7 shadow-sm lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                      {activeProduct.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECE8E1] px-2.5 py-1 text-[11px] font-medium text-[#57534E]">
                      <Clock className="h-3 w-3 text-[#9A6B4C]" />
                      {activeProduct.leadTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-3xl font-medium leading-tight text-[#1C1917]">
                    {activeProduct.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#57534E]">{activeProduct.subtitle}</p>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#1C1917]/8 bg-[#ECE8E1] aspect-[16/10]">
                    <img
                      src={defaultSwatch.image}
                      alt={activeProduct.name}
                      fetchPriority="low"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Key Architectural Specs */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#ECE8E1]/70 p-4 text-xs">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.15em] text-[#78716C]">
                        Ölçüler (G × D × Y)
                      </span>
                      <span className="mt-1 block font-semibold text-[#1C1917]">
                        {activeProduct.dimensions.width} × {activeProduct.dimensions.depth} ×{" "}
                        {activeProduct.dimensions.height} cm
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.15em] text-[#78716C]">
                        Malzeme
                      </span>
                      <span className="mt-1 block font-semibold text-[#1C1917] truncate">
                        {defaultSwatch.name}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#1C1917]/10">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#57534E]">Başlangıç Fiyatı</span>
                    <span className="font-editorial text-3xl font-semibold text-[#1C1917]">
                      {formatPrice(activeProduct.price)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() =>
                          addSelection({
                            productId: activeProduct.id,
                            slug: activeProduct.slug,
                            name: activeProduct.name,
                            swatchName: defaultSwatch.name,
                            image: defaultSwatch.image,
                            price: activeProduct.price,
                            dimensions: `${activeProduct.dimensions.width}×${activeProduct.dimensions.depth}×${activeProduct.dimensions.height} cm`,
                          })
                        }
                        className="inline-flex h-11 items-center justify-center rounded-full bg-[#1C1917] px-4 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                      >
                        Seçkiye Ekle
                      </motion.button>

                      <Link
                        to={`/urun/${activeProduct.slug}`}
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#1C1917]/20 bg-white/80 px-4 text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] hover:bg-white"
                      >
                        <span>İncele</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {activeProduct.customizable && (
                      <button
                        type="button"
                        onClick={() =>
                          openBespokeDrawer({
                            productName: activeProduct.name,
                            material: defaultSwatch.name,
                            dimensions: `${activeProduct.dimensions.width} × ${activeProduct.dimensions.depth} cm`,
                          })
                        }
                        className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-xs font-medium text-[#9A6B4C] hover:bg-[#9A6B4C]/10 transition cursor-pointer"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        <span>Bu parça için özel ölçü teklifi al</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
