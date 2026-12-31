import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Clock,
  Ruler,
  ShieldCheck,
  Truck,
  Calendar,
  Sparkles,
  Camera,
} from "lucide-react";
import { PRODUCTS, formatPrice } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";
import { ProductCard } from "../components/ProductCard";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const [selectedSwatchIdx, setSelectedSwatchIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<"materials" | "care">("materials");
  const { addSelection, openBespokeDrawer, setAppointmentOpen, openARStudio } = useAtelier();

  useEffect(() => {
    setSelectedSwatchIdx(0);
  }, [slug]);

  const activeSwatch = product.swatches[selectedSwatchIdx] ?? product.swatches[0];
  const finalPrice = product.price + (activeSwatch.priceDelta ?? 0);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-[68px]">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Sayfa yolu" className="mb-8 flex items-center gap-2 text-xs text-[#57534E]">
          <Link
            to="/koleksiyonlar"
            className="inline-flex items-center gap-1.5 hover:text-[#1C1917] transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Koleksiyonlar</span>
          </Link>
          <span>/</span>
          <Link
            to={`/koleksiyonlar?kategori=${product.category}`}
            className="hover:text-[#1C1917] transition"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="font-medium text-[#1C1917]">{product.name}</span>
        </nav>

        {/* Main 2-Column Product Showcase */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="relative overflow-hidden rounded-[26px] border border-[#1C1917]/10 bg-[#ECE8E1] aspect-[4/3] shadow-sm">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeSwatch.id}
                  src={activeSwatch.image}
                  alt={`${product.name} — ${activeSwatch.name}`}
                  fetchPriority="high"
                  initial={{ opacity: 0.4, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Floating Live Camera AR Launch Pill */}
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => openARStudio(product.id, selectedSwatchIdx)}
                className="absolute bottom-4 right-4 inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#1C1917]/85 px-4 text-xs font-medium text-[#F6F4F0] shadow-lg backdrop-blur-md transition hover:bg-[#9A6B4C] cursor-pointer"
              >
                <Camera className="h-4 w-4 text-[#E0B38E]" />
                <span>Odamda Gör (3D AR)</span>
              </motion.button>
            </div>

            {/* Technical Dimension Blueprint Card */}
            <div className="rounded-[22px] border border-[#1C1917]/10 bg-white/75 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                  Teknik Ölçü Şeması
                </span>
                {product.customizable && (
                  <span className="text-xs font-medium text-[#3F4A3C]">
                    Özel santimetre uyarlamasına açık
                  </span>
                )}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl bg-[#F6F4F0] p-3.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Genişlik
                  </span>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
                    {product.dimensions.width} cm
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F4F0] p-3.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Derinlik
                  </span>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
                    {product.dimensions.depth} cm
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F4F0] p-3.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    Yükseklik
                  </span>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
                    {product.dimensions.height} cm
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F4F0] p-3.5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#78716C]">
                    {product.dimensions.seatHeight ? "Oturum Yük." : "Teslimat"}
                  </span>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-[#1C1917]">
                    {product.dimensions.seatHeight
                      ? `${product.dimensions.seatHeight} cm`
                      : product.leadTime.split("•")[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Detail & Conversion Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                  {product.categoryLabel}
                </span>
                <span className="text-[#D6CFC3]">•</span>
                <span className="inline-flex items-center gap-1 text-xs text-[#57534E]">
                  <Clock className="h-3.5 w-3.5 text-[#9A6B4C]" />
                  {activeSwatch.leadTime || product.leadTime}
                </span>
              </div>

              <h1 className="mt-2 font-editorial text-4xl font-medium leading-[1.08] text-[#1C1917] sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-base text-[#57534E]">{product.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-editorial text-4xl font-semibold text-[#1C1917]">
                  {formatPrice(finalPrice)}
                </span>
                <span className="text-xs text-[#78716C]">KDV ve ücretsiz kurulum dahil</span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#57534E]">{product.description}</p>

            {/* Swatch Selector */}
            <div className="space-y-3 border-y border-[#1C1917]/10 py-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
                  Doku & Malzeme Seçimi
                </span>
                <span className="text-[#57534E]">{activeSwatch.name}</span>
              </div>

              <div className="grid gap-2.5">
                {product.swatches.map((sw, idx) => {
                  const selected = idx === selectedSwatchIdx;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setSelectedSwatchIdx(idx)}
                      className={`flex items-center justify-between rounded-2xl border p-3 text-left transition cursor-pointer ${
                        selected
                          ? "border-[#1C1917] bg-white shadow-xs"
                          : "border-[#1C1917]/10 bg-white/50 hover:border-[#9A6B4C]/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1C1917]/15"
                          style={{ backgroundColor: sw.hex }}
                        >
                          {selected && <Check className="h-4 w-4 text-[#1C1917]" />}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#1C1917]">{sw.name}</p>
                          <p className="text-[11px] text-[#78716C]">{sw.material}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#57534E]">
                        {sw.priceDelta && sw.priceDelta !== 0
                          ? `${sw.priceDelta > 0 ? "+" : ""}${formatPrice(sw.priceDelta)}`
                          : "Dahil"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary & Secondary Conversion CTAs */}
            <div className="space-y-3">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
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
                className="flex h-13 w-full items-center justify-center rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0] shadow-md transition hover:bg-[#9A6B4C] cursor-pointer"
              >
                Seçkime Ekle • {formatPrice(finalPrice)}
              </motion.button>

              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => openARStudio(product.id, selectedSwatchIdx)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#9A6B4C]/45 bg-[#9A6B4C]/10 text-sm font-semibold text-[#7D5439] transition hover:bg-[#9A6B4C] hover:text-white cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                <span>Kamerayla Odamda Gör (Gerçek Ölçek 3D)</span>
              </motion.button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    openBespokeDrawer({
                      productName: product.name,
                      material: `${activeSwatch.name} (${activeSwatch.material})`,
                      dimensions: `${product.dimensions.width} × ${product.dimensions.depth} cm`,
                    })
                  }
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#1C1917]/20 bg-white text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5 text-[#9A6B4C]" />
                  <span>Özel Ölçü Teklifi Al</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#1C1917]/20 bg-white text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#9A6B4C]" />
                  <span>Showroom’da Gör</span>
                </button>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#ECE8E1]/70 p-4 text-xs text-[#57534E]">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#9A6B4C]" />
                <span>Ücretsiz Nakliye & Kurulum</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#9A6B4C]" />
                <span>5 Yıl Yapısal Garanti</span>
              </div>
            </div>

            {/* Materials & Care Tabs */}
            <div className="pt-2">
              <div className="flex gap-6 border-b border-[#1C1917]/10">
                <button
                  type="button"
                  onClick={() => setActiveTab("materials")}
                  className={`pb-3 text-xs font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${
                    activeTab === "materials"
                      ? "border-b-2 border-[#1C1917] text-[#1C1917]"
                      : "text-[#78716C] hover:text-[#1C1917]"
                  }`}
                >
                  Zanaat & Malzeme
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("care")}
                  className={`pb-3 text-xs font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${
                    activeTab === "care"
                      ? "border-b-2 border-[#1C1917] text-[#1C1917]"
                      : "text-[#78716C] hover:text-[#1C1917]"
                  }`}
                >
                  Bakım Rehberi
                </button>
              </div>

              {activeTab === "materials" ? (
                <div className="mt-4 space-y-3 text-sm text-[#57534E]">
                  <p className="leading-relaxed">{product.craftNote}</p>
                  <ul className="space-y-2">
                    {product.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2 text-xs text-[#1C1917]">
                        <Sparkles className="h-3.5 w-3.5 text-[#9A6B4C]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <ul className="mt-4 space-y-2.5 text-sm text-[#57534E]">
                  {product.care.map((c) => (
                    <li key={c} className="leading-relaxed">
                      • {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        <section className="mt-24 border-t border-[#1C1917]/10 pt-16">
          <h2 className="font-editorial text-3xl font-medium text-[#1C1917] sm:text-4xl">
            Bu Parçayla Uyumlu Tamamlayıcılar
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
