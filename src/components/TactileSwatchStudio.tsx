import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Ruler, ShieldCheck, ArrowRight } from "lucide-react";
import { PRODUCTS, formatPrice } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";

export function TactileSwatchStudio() {
  const sora = PRODUCTS[0]; // Sora Modüler Kanepe with 3 pixel-aligned studio shots
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { addSelection, openBespokeDrawer } = useAtelier();

  const activeSwatch = sora.swatches[selectedIdx];
  const computedPrice = sora.price + (activeSwatch.priceDelta ?? 0);

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="overflow-hidden rounded-[28px] border border-[#1C1917]/10 bg-white/75 shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* Left Live Visual Studio Stage */}
            <div className="relative w-full min-w-0 overflow-hidden bg-[#ECE8E1] lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[540px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSwatch.id}
                  src={activeSwatch.image}
                  alt={`${sora.name} — ${activeSwatch.name}`}
                  initial={{ opacity: 0.35, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Floating Material Tag */}
              <div className="absolute left-5 top-5 flex items-center gap-2.5 rounded-full border border-white/50 bg-[#F6F4F0]/90 px-4 py-2 backdrop-blur-md shadow-sm">
                <span
                  className="h-3.5 w-3.5 rounded-full border border-[#1C1917]/20"
                  style={{ backgroundColor: activeSwatch.hex }}
                />
                <span className="text-xs font-semibold text-[#1C1917]">{activeSwatch.name}</span>
                <span className="text-xs text-[#57534E]">• {activeSwatch.material}</span>
              </div>

              {/* Preload sibling swatches silently with low priority */}
              <div className="hidden" aria-hidden="true">
                {sora.swatches.map((sw) => (
                  <img key={sw.id} src={sw.image} alt="" fetchPriority="low" />
                ))}
              </div>
            </div>

            {/* Right Interactive Tactile Selector */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                  Canlı Doku & Kartela Stüdyosu
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.1] text-[#1C1917]">
                  Dokuyu Seçin, Işıktaki Tonunu Anında Görün
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  İmza tasarımımız <strong>{sora.name}</strong> üzerinde İtalyan yün bukle, ağır
                  gramaj Belçika keteni ve leke itici nubuk-keten seçeneklerini gerçek stüdyo
                  ışığında karşılaştırın.
                </p>

                {/* Swatch Cards */}
                <div className="mt-7 space-y-2.5" role="radiogroup" aria-label="Kumaş seçimi">
                  {sora.swatches.map((swatch, idx) => {
                    const isSelected = idx === selectedIdx;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                          isSelected
                            ? "border-[#1C1917] bg-[#F6F4F0] shadow-xs"
                            : "border-[#1C1917]/10 bg-white/60 hover:border-[#9A6B4C]/40"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1C1917]/15 shadow-inner"
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {isSelected && (
                              <Check
                                className={`h-4 w-4 ${
                                  idx === 0 ? "text-[#1C1917]" : "text-white"
                                }`}
                              />
                            )}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#1C1917]">{swatch.name}</p>
                            <p className="text-xs text-[#57534E]">{swatch.material}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-xs font-semibold text-[#1C1917]">
                            {swatch.priceDelta && swatch.priceDelta > 0
                              ? `+${formatPrice(swatch.priceDelta)}`
                              : "Standart"}
                          </p>
                          <p className="text-[11px] text-[#78716C]">{swatch.leadTime}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price & Actions */}
              <div className="mt-8 border-t border-[#1C1917]/10 pt-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-[#57534E]">Seçili Kombinasyon ({sora.dimensions.width} cm)</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#3F4A3C]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Martindale 85.000 • 5 Yıl İskelet Garantisi
                    </p>
                  </div>
                  <p className="font-editorial text-3xl font-semibold text-[#1C1917]">
                    {formatPrice(computedPrice)}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() =>
                      addSelection({
                        productId: sora.id,
                        slug: sora.slug,
                        name: sora.name,
                        swatchName: activeSwatch.name,
                        image: activeSwatch.image,
                        price: computedPrice,
                        dimensions: `${sora.dimensions.width}×${sora.dimensions.depth}×${sora.dimensions.height} cm`,
                      })
                    }
                    className="flex h-12 flex-1 items-center justify-center rounded-full bg-[#1C1917] px-6 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                  >
                    Bu Dokuyla Seçkiye Ekle
                  </motion.button>

                  <button
                    type="button"
                    onClick={() =>
                      openBespokeDrawer({
                        productName: sora.name,
                        material: `${activeSwatch.name} (${activeSwatch.material})`,
                        dimensions: `${sora.dimensions.width} × ${sora.dimensions.depth} cm`,
                      })
                    }
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#1C1917]/20 bg-white px-5 text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] cursor-pointer"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>Özel Ölçü</span>
                  </button>
                </div>

                <Link
                  to={`/urun/${sora.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
                >
                  <span>Tüm teknik ölçü ve bakım detaylarını gör</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
