import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ShieldCheck,
  Truck,
  Ruler,
  Trees,
  ChevronDown,
  MapPin,
  Sparkles,
  Camera,
} from "lucide-react";
import { CATEGORIES, FAQS, MEDIA, PRODUCTS, PROJECTS } from "../data/catalog";
import { ShopTheRoom } from "../components/ShopTheRoom";
import { TactileSwatchStudio } from "../components/TactileSwatchStudio";
import { ProductCard } from "../components/ProductCard";
import { useAtelier } from "../context/AtelierContext";

const TRUST_PILLARS = [
  {
    icon: Trees,
    title: "FSC Masif Ahşap",
    desc: "Sıfır VOC doğal bitkisel yağ ile korunan gerçek ceviz ve meşe.",
  },
  {
    icon: Ruler,
    title: "Santimetresine Özel",
    desc: "Her tasarım odanızın mimari ölçüsüne ve ışık tonuna göre uyarlanır.",
  },
  {
    icon: Truck,
    title: "Beyaz Eldiven Teslimat",
    desc: "Kendi uzman ekibimizle ücretsiz nakliye, yerinde kurulum ve yerleşim.",
  },
  {
    icon: ShieldCheck,
    title: "5 Yıl Yapısal Garanti",
    desc: "Nesiller boyu formunu koruyan gürgen iskelet ve atölye bakım desteği.",
  },
];

export function HomePage() {
  const { setAppointmentOpen, openBespokeDrawer, openARStudio } = useAtelier();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="pt-[68px]">
      {/* 1. CINEMATIC ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#ECE8E1]">
        <div className="relative min-h-[620px] lg:min-h-[760px] w-full flex items-center">
          {/* LCP Hero Image — fetchPriority="high", NO loading="lazy" */}
          <img
            src={MEDIA.heroLiving}
            alt="Atelier Maren doğal kireçtaşı ve bukle mimari salon koleksiyonu"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Soft Directional Veil on Left for AAA Readability over quiet plaster */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F4F0]/92 via-[#F6F4F0]/55 to-transparent lg:via-[#F6F4F0]/35" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F6F4F0] to-transparent" />

          <div className="relative mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/15 bg-[#F6F4F0]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C] backdrop-blur-md">
                <span>2026 Mimari Koleksiyon</span>
                <span className="h-1 w-1 rounded-full bg-[#9A6B4C]" />
                <span>İstanbul Atölye</span>
              </div>

              <h1 className="mt-6 font-editorial text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-[#1C1917] sm:text-6xl lg:text-[68px]">
                Mekâna Sessiz Bir <em className="italic font-normal text-[#9A6B4C]">Mimari</em>{" "}
                Denge Katın
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#292524] sm:text-[17px]">
                Doğal masif ceviz, honlanmış Denizli traverteni ve Belçika keteni ile İstanbul
                atölyemizde üretilen zamansız mobilyalar. Evinizin ölçüsüne göre uyarlanır,
                ücretsiz kurulur.
              </p>

              {/* Dual Conversion CTAs */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/koleksiyonlar"
                    className="inline-flex h-13 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#1C1917] px-8 text-sm font-medium text-[#F6F4F0] shadow-lg shadow-[#1C1917]/15 transition hover:bg-[#9A6B4C]"
                  >
                    <span>Koleksiyonu Keşfet</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="inline-flex h-13 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#1C1917]/25 bg-[#F6F4F0]/85 px-7 text-sm font-medium text-[#1C1917] backdrop-blur-md transition hover:border-[#1C1917] hover:bg-white cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#9A6B4C]" />
                  <span>Showroom Randevusu Al</span>
                </motion.button>
              </div>

              {/* Micro Trust Proof */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3F4A3C]" />
                  Ücretsiz İç Mimarlık Danışmanlığı
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9A6B4C]" />
                  4.9 / 5 • 420+ Teslim Edilmiş Konut
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST PILLARS RIBBON */}
      <section className="border-b border-[#1C1917]/8 bg-[#F6F4F0] py-12">
        <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1C1917]/10 bg-white/80 text-[#9A6B4C]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1917]">{pillar.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{pillar.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. EDITORIAL CATEGORY CURATION (4 VERTICAL PORTRAITS) */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                Yaşam Alanlarına Göre
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
                Mimari Koleksiyonlar
              </h2>
            </div>
            <Link
              to="/koleksiyonlar"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#9A6B4C] transition"
            >
              <span>Tüm Parçaları Gör</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={`/koleksiyonlar?kategori=${cat.id}`}
                  className="group relative block overflow-hidden rounded-[24px] border border-[#1C1917]/10 bg-[#ECE8E1] aspect-[3/4] shadow-sm"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#F6F4F0]">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6DFD3]">
                      {cat.count}
                    </span>
                    <h3 className="mt-1.5 font-editorial text-3xl font-medium leading-tight">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#E6DFD3]/90">{cat.subtitle}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <span>İncele</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SHOP THE ROOM HOTSPOTS */}
      <ShopTheRoom />

      {/* 5. TACTILE SWATCH STUDIO */}
      <TactileSwatchStudio />

      {/* 5.5 MOBILE CAMERA 3D AR ROOM PREVIEW STUDIO CALLOUT */}
      <section className="py-16 lg:py-20 bg-[#1C1917] text-[#F6F4F0] relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#9A6B4C]/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#3F4A3C]/25 blur-3xl" />

        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89D7C]/35 bg-[#C89D7C]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0B38E]">
                <Camera className="h-3.5 w-3.5" />
                <span>Canlı Kamera • 3D Mekân Önizleme</span>
              </div>

              <h2 className="font-editorial text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Telefonunuzu Odanızın Köşesine Tutun,{" "}
                <em className="italic font-normal text-[#C89D7C]">Canlı Görün</em>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-[#D6CFC3] sm:text-base">
                Uygulama indirmeden doğrudan mobil kameranızla seçtiğiniz kanepe, berjer veya
                traverten sehpayı salonunuzun gerçek köşesine yerleştirin. İki parmakla 360°
                döndürün, kumaş dokularını anında değiştirin ve fotoğrafını kaydedin.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => openARStudio("sora-sofa", 0)}
                  className="inline-flex h-13 items-center gap-2.5 rounded-full bg-[#9A6B4C] px-7 text-sm font-medium text-white shadow-lg shadow-[#9A6B4C]/25 transition hover:bg-[#B27E5B] cursor-pointer"
                >
                  <Camera className="h-4 w-4" />
                  <span>Kamerayı Aç & Odamda Dene</span>
                </motion.button>

                <span className="text-xs text-[#A8A29E]">
                  iOS & Android tarayıcı uyumlu • Oda fotoğrafı yükleme destekli
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89D7C]">
                  Hızlı 3D AR Seçimi
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {PRODUCTS.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openARStudio(item.id, 0)}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] text-left transition hover:border-[#C89D7C]/60 hover:bg-white/[0.09] cursor-pointer"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={item.swatches[0].image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1917]/80 text-[#E0B38E] backdrop-blur-md">
                          <Camera className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="truncate text-xs font-medium text-[#F6F4F0]">{item.name}</p>
                        <p className="mt-0.5 text-[10px] text-[#A8A29E]">
                          {item.dimensions.width}×{item.dimensions.depth} cm
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE CURATED PIECES */}
      <section className="py-20 lg:py-28 bg-[#ECE8E1]/45 border-t border-[#1C1917]/8">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                Seçkin Tasarımlar
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.1] text-[#1C1917] sm:text-5xl">
                İmza Parçalarımız
              </h2>
            </div>
            <Link
              to="/koleksiyonlar"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1C1917]/20 bg-white/80 px-6 text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917]"
            >
              <span>Tüm Koleksiyonu Aç ({PRODUCTS.length} Ürün)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. ATELIER CRAFTSMANSHIP & SAMPLE BOX */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-[26px] border border-[#1C1917]/10 bg-[#ECE8E1] lg:col-span-6 aspect-[4/3] shadow-lg"
            >
              <img
                src={MEDIA.atelierCraft}
                alt="Atelier Maren zanaat atölyesi ahşap işçiliği ve kumaş kartelası"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                İstanbul Zanaat Atölyesi
              </p>
              <h2 className="font-editorial text-4xl font-medium leading-[1.1] text-[#1C1917] sm:text-5xl">
                Seri Üretim Değil, Dokunarak Yaşlanan{" "}
                <em className="italic font-normal text-[#9A6B4C]">Miras</em> Parçalar
              </h2>
              <p className="text-base leading-relaxed text-[#57534E]">
                Atelier Maren’de her bir kanepe iskeleti, her masif ceviz birleşim ve her
                honlanmış Denizli traverteni siparişinizle birlikte tek tek seçilir. Karar
                vermeden önce malzemeye evinizin kendi ışığında dokunabilmeniz için ücretsiz 5’li
                kartela kutumuzu adresinize gönderiyoruz.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-[#1C1917]/10 py-6">
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#1C1917]">18+</p>
                  <p className="mt-1 text-xs text-[#57534E]">Yıllık Atölye Zanaatı</p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#1C1917]">64</p>
                  <p className="mt-1 text-xs text-[#57534E]">Kumaş & Doğal Taş Dokusu</p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#1C1917]">21 Gün</p>
                  <p className="mt-1 text-xs text-[#57534E]">Ortalama Özel Üretim</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/malzemeler"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1C1917] px-7 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C]"
                >
                  <span>Malzeme Kartelasını İncele</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openBespokeDrawer({
                      productName: "Ücretsiz 5’li Kumaş & Ahşap Kartela Kutusu",
                      material: "Yulaf Bukle, Belçika Keteni, Amerikan Cevizi, Traverten",
                    })
                  }
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[#1C1917]/20 bg-white px-7 text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#9A6B4C]" />
                  <span>Ücretsiz Kartela Kutusu İste</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. COMPLETED ARCHITECTURAL PROJECTS (LIVING SPACES) */}
      <section className="bg-[#1C1917] py-20 text-[#F6F4F0] lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C89D7C]">
                Yaşayan Mekânlar
              </p>
              <h2 className="mt-3 font-editorial text-4xl font-medium leading-[1.1] sm:text-5xl">
                Teslim Edilen Mimari Projeler
              </h2>
            </div>
            <Link
              to="/projeler"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#E6DFD3] hover:text-white transition"
            >
              <span>Tüm Referansları İncele</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {PROJECTS.slice(0, 2).map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04]"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#1C1917]/80 px-3.5 py-1.5 text-[11px] font-medium text-[#E6DFD3] backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#C89D7C]" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.area}</span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C89D7C]">
                    {project.scope}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-medium text-[#F6F4F0]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D6CFC3]">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.piecesUsed.map((piece) => (
                      <span
                        key={piece}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-[#E6DFD3]"
                      >
                        {piece}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ & FINAL SHOWROOM CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Heading + Direct CTA Card */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                Sıkça Sorulanlar
              </p>
              <h2 className="font-editorial text-4xl font-medium leading-[1.1] text-[#1C1917] sm:text-5xl">
                Karar Sürecinizi Kolaylaştıran Net Yanıtlar
              </h2>
              <p className="text-sm leading-relaxed text-[#57534E]">
                Özel ölçü üretim, kumaş dayanımı, teslimat takvimi veya iç mimarlık projeleriniz
                için aklınızdaki tüm sorulara şeffaf yanıtlar.
              </p>

              <div className="rounded-[24px] border border-[#1C1917]/10 bg-[#ECE8E1]/80 p-6 space-y-4">
                <p className="font-editorial text-2xl text-[#1C1917]">
                  Evinizin planıyla Nişantaşı Showroom’a kahveye bekleriz.
                </p>
                <p className="text-xs leading-relaxed text-[#57534E]">
                  İç mimar ekibimizle 45 dakikalık birebir yerleşim, renk ve malzeme çalışması
                  tamamen ücretsizdir.
                </p>
                <button
                  type="button"
                  onClick={() => setAppointmentOpen(true)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Ücretsiz Showroom Randevusu Al</span>
                </button>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="lg:col-span-7 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/10">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-editorial text-2xl font-medium text-[#1C1917]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#9A6B4C] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 pr-8 text-sm leading-relaxed text-[#57534E]"
                      >
                        {faq.a}
                      </motion.p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
