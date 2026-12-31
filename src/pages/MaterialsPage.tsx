import { useState } from "react";
import { Check, Package, Sparkles } from "lucide-react";
import { MATERIAL_LIBRARY, MEDIA } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";

export function MaterialsPage() {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([
    "Yulaf Bukle",
    "Amerikan Cevizi",
    "Denizli Krem Traverten",
  ]);
  const { openBespokeDrawer, showToast } = useAtelier();

  function toggleSample(name: string) {
    setSelectedSamples((prev) => {
      if (prev.includes(name)) return prev.filter((item) => item !== name);
      if (prev.length >= 5) {
        showToast("Ücretsiz kartela kutusuna en fazla 5 doku seçebilirsiniz.");
        return prev;
      }
      return [...prev, name];
    });
  }

  return (
    <div className="pt-[68px]">
      {/* Hero Banner */}
      <section className="border-b border-[#1C1917]/10 bg-[#ECE8E1]/65 py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
              Malzeme Kütüphanesi
            </p>
            <h1 className="mt-3 font-editorial text-5xl font-medium leading-[1.08] text-[#1C1917] sm:text-6xl">
              Dokunarak Yaşlanan Doğal Malzemeler
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
              Beğendiğiniz en fazla 5 kumaş, masif ahşap ve doğal taş numunesini seçin;{" "}
              <strong className="text-[#1C1917]">Atelier Maren Kartela Kutusu</strong>’nu ücretsiz
              olarak adresinize gönderelim.
            </p>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-[#1C1917]/10 aspect-[4/3] lg:col-span-5">
            <img
              src={MEDIA.atelierCraft}
              alt="Atelier Maren kumaş ve ahşap kartela örnekleri"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Swatch Groups */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] space-y-16 px-4 sm:px-8">
          {MATERIAL_LIBRARY.map((section) => (
            <div key={section.group}>
              <div className="max-w-2xl">
                <h2 className="font-editorial text-3xl font-medium text-[#1C1917] sm:text-4xl">
                  {section.group}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {section.description}
                </p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {section.items.map((item) => {
                  const isPicked = selectedSamples.includes(item.name);
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => toggleSample(item.name)}
                      aria-pressed={isPicked}
                      className={`group flex flex-col justify-between rounded-[22px] border p-5 text-left transition cursor-pointer ${
                        isPicked
                          ? "border-[#1C1917] bg-white shadow-md"
                          : "border-[#1C1917]/10 bg-white/65 hover:border-[#9A6B4C]/50 hover:bg-white"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className="h-16 w-16 rounded-2xl border border-[#1C1917]/15 shadow-inner"
                            style={{ backgroundColor: item.hex }}
                          />
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                              isPicked
                                ? "border-[#1C1917] bg-[#1C1917] text-white"
                                : "border-[#1C1917]/20 text-transparent group-hover:border-[#9A6B4C]"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        </div>
                        <h3 className="mt-4 font-editorial text-2xl font-medium text-[#1C1917]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#9A6B4C]">{item.origin}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{item.spec}</p>
                      </div>
                      <span className="mt-4 text-[11px] font-medium text-[#78716C]">
                        {isPicked ? "Kartela kutusuna eklendi" : "+ Kutuya ekle"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sticky / Bottom Sample Box Builder Banner */}
          <div className="rounded-[26px] border border-[#1C1917]/15 bg-[#1C1917] p-6 sm:p-8 text-[#F6F4F0] shadow-xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C89D7C]">
                  <Package className="h-4 w-4" />
                  <span>Ücretsiz Kartela Kutunuz ({selectedSamples.length}/5)</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedSamples.length > 0 ? (
                    selectedSamples.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-[#E6DFD3]"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-[#A8A29E]">
                      Yukarıdan incelemek istediğiniz dokuları seçin.
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openBespokeDrawer({
                    productName: "Ücretsiz 5’li Atelier Maren Kartela Kutusu",
                    material: selectedSamples.join(", ") || "Standart Karma Kartela",
                    dimensions: "Kargo ile 48 saatte teslim",
                  })
                }
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#9A6B4C] px-7 text-xs font-semibold text-white transition hover:bg-[#B27E5B] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Kartela Kutusunu Ücretsiz İste</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
