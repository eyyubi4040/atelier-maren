import { Link } from "react-router-dom";
import { ArrowRight, Ruler } from "lucide-react";
import { MEDIA, PRODUCTS, formatPrice } from "../data/catalog";
import { ShopTheRoom } from "../components/ShopTheRoom";
import { useAtelier } from "../context/AtelierContext";

const ROOM_CONCEPTS = [
  {
    id: "salon",
    tag: "Konsept 01 • Salon",
    title: "Kireçtaşı & Bukle Dinginliği",
    area: "32 – 45 m² salonlar için ideal",
    image: MEDIA.heroLiving,
    description:
      "Alçak profilli Sora Modüler Kanepe, organik kesimli Monolit Traverten Sehpa ve Vela Masif Berjer üçlüsüyle doğal ışığı kesmeyen akışkan bir sohbet alanı.",
    productSlugs: ["sora-moduler-kanepe", "monolit-traverten-sehpa", "vela-masif-berjer"],
  },
  {
    id: "yemek",
    tag: "Konsept 02 • Yemek Odası",
    title: "Masif Ceviz Davet Masası",
    area: "8 – 10 kişilik yemek alanları",
    image: MEDIA.catYemek,
    description:
      "Kanallı sütun ayaklı Arden Yemek Masası ve doğal meşe dokulu tamamlayıcı konsol ile akşam davetlerine mimari bir sıcaklık.",
    productSlugs: ["arden-masif-yemek-masasi", "flute-mese-traverten-konsol"],
  },
  {
    id: "yatak",
    tag: "Konsept 03 • Master Suite",
    title: "Belçika Keteni & Sıcak Işık",
    area: "22 – 35 m² ebeveyn suitleri",
    image: MEDIA.catYatak,
    description:
      "Geniş yastıklı Solis Mimari Keten Karyola, 2700K sıcak alabaster ışık ve el dokuma Kora yün halı ile günün tüm yorgunluğunu silen sakinlik.",
    productSlugs: ["solis-mimari-keten-karyola", "luma-kaymaktasi-lambader", "kora-el-dokuma-yun-hali"],
  },
];

export function SpacesPage() {
  const { openBespokeDrawer } = useAtelier();

  return (
    <div className="pt-[68px]">
      <section className="border-b border-[#1C1917]/10 bg-[#ECE8E1]/65 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
            Bütünleşik Yaşam Alanları
          </p>
          <h1 className="mt-3 font-editorial text-5xl font-medium leading-[1.08] text-[#1C1917] sm:text-6xl">
            Oda Bazlı Mekân Konseptleri
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            Tekil mobilyalar yerine oranları, renk sıcaklıkları ve doku geçişleri birbiriyle
            konuşan bütünleşik oda kompozisyonları kurguluyoruz.
          </p>
        </div>
      </section>

      {/* Interactive Shop The Room Explorer */}
      <ShopTheRoom />

      {/* Room-by-Room Curations */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] space-y-20 px-4 sm:px-8">
          {ROOM_CONCEPTS.map((concept, idx) => {
            const pieces = concept.productSlugs
              .map((s) => PRODUCTS.find((p) => p.slug === s))
              .filter(Boolean);
            const bundleTotal = pieces.reduce((acc, p) => acc + (p?.price ?? 0), 0);

            return (
              <div
                key={concept.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`w-full min-w-0 overflow-hidden rounded-[26px] border border-[#1C1917]/10 bg-[#ECE8E1] aspect-[16/11] lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={concept.image}
                    alt={concept.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className={`space-y-5 lg:col-span-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
                    {concept.tag}
                  </span>
                  <h2 className="font-editorial text-4xl font-medium text-[#1C1917]">
                    {concept.title}
                  </h2>
                  <p className="text-xs font-medium text-[#78716C]">{concept.area}</p>
                  <p className="text-sm leading-relaxed text-[#57534E]">{concept.description}</p>

                  <div className="divide-y divide-[#1C1917]/10 rounded-2xl border border-[#1C1917]/10 bg-white/75 px-4">
                    {pieces.map((p) =>
                      p ? (
                        <Link
                          key={p.id}
                          to={`/urun/${p.slug}`}
                          className="flex items-center justify-between py-3 text-sm hover:text-[#9A6B4C] transition"
                        >
                          <span className="font-medium">{p.name}</span>
                          <span className="text-xs text-[#57534E]">{formatPrice(p.price)}</span>
                        </Link>
                      ) : null
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div>
                      <span className="block text-[11px] text-[#78716C]">Kompozisyon Toplamı</span>
                      <span className="font-editorial text-2xl font-semibold text-[#1C1917]">
                        {formatPrice(bundleTotal)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBespokeDrawer({
                          productName: `${concept.title} (Oda Konsepti)`,
                          material: "Mekâna özel doku ve ölçü uyarlaması",
                        })
                      }
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                    >
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Odama Göre Uyarla</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
