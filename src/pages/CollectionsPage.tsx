import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Ruler } from "lucide-react";
import { CATEGORIES, CategoryId, PRODUCTS } from "../data/catalog";
import { ProductCard } from "../components/ProductCard";
import { useAtelier } from "../context/AtelierContext";

export function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get("kategori") as CategoryId | "tumu") || "tumu";
  const [activeCategory, setActiveCategory] = useState<CategoryId | "tumu">(initialCat);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const { openBespokeDrawer } = useAtelier();

  function selectCategory(cat: CategoryId | "tumu") {
    setActiveCategory(cat);
    if (cat === "tumu") {
      searchParams.delete("kategori");
    } else {
      searchParams.set("kategori", cat);
    }
    setSearchParams(searchParams, { replace: true });
  }

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCategory !== "tumu") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (onlyInStock) {
      list = list.filter((p) => p.inStock);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, onlyInStock, sortBy]);

  return (
    <div className="pt-[68px]">
      {/* Page Banner */}
      <section className="border-b border-[#1C1917]/10 bg-[#ECE8E1]/65 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
            Atelier Maren Katalog
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-editorial text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-6xl">
                Tüm Koleksiyonlar
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                Her parça doğal masif ahşap, honlanmış taş ve Avrupa dokuma kumaşlarla üretilir.
                Ölçü ve doku özelleştirmeleri için dilediğiniz üründen doğrudan teklif alabilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBespokeDrawer()}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#1C1917]/20 bg-white px-5 text-xs font-medium text-[#1C1917] transition hover:border-[#1C1917] cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5 text-[#9A6B4C]" />
              <span>Özel Ölçü & Proje Teklifi</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1C1917]/10 pb-6 md:flex-row md:items-center">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => selectCategory("tumu")}
                className={`h-10 rounded-full px-5 text-xs font-medium transition cursor-pointer ${
                  activeCategory === "tumu"
                    ? "bg-[#1C1917] text-[#F6F4F0]"
                    : "border border-[#1C1917]/15 bg-white/80 text-[#57534E] hover:text-[#1C1917]"
                }`}
              >
                Tümü ({PRODUCTS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.id)}
                  className={`h-10 rounded-full px-5 text-xs font-medium transition cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#1C1917] text-[#F6F4F0]"
                      : "border border-[#1C1917]/15 bg-white/80 text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Stock & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex h-10 items-center gap-2 rounded-full border border-[#1C1917]/15 bg-white/80 px-4 text-xs font-medium text-[#1C1917] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="accent-[#3F4A3C]"
                />
                <span>Yalnızca Stokta Olanlar</span>
              </label>

              <div className="inline-flex h-10 items-center gap-2 rounded-full border border-[#1C1917]/15 bg-white/80 px-4 text-xs text-[#57534E]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <select
                  aria-label="Sıralama"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent font-medium text-[#1C1917] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Önerilen Sıralama</option>
                  <option value="price-asc">Fiyat: Artan</option>
                  <option value="price-desc">Fiyat: Azalan</option>
                </select>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-editorial text-3xl text-[#1C1917]">
                Bu filtrede hazır stok parça bulunmuyor.
              </p>
              <p className="mt-2 text-sm text-[#57534E]">
                Tüm parçalarımızı 21 iş gününde sizin seçtiğiniz ölçü ve dokuyla üretebiliriz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOnlyInStock(false);
                  selectCategory("tumu");
                }}
                className="mt-6 h-11 rounded-full bg-[#1C1917] px-6 text-xs font-medium text-white cursor-pointer"
              >
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
