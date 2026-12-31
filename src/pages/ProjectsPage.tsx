import { MapPin, Calendar, Ruler, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "../data/catalog";
import { useAtelier } from "../context/AtelierContext";

export function ProjectsPage() {
  const { setAppointmentOpen, openBespokeDrawer } = useAtelier();

  return (
    <div className="pt-[68px]">
      <section className="border-b border-[#1C1917]/10 bg-[#1C1917] py-16 text-[#F6F4F0] lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C89D7C]">
            Anahtar Teslim & Özel Üretim
          </p>
          <h1 className="mt-3 font-editorial text-5xl font-medium leading-[1.08] sm:text-6xl">
            Tamamlanan Mimari Projeler
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#D6CFC3] sm:text-base">
            Konut sahipleri ve iç mimarlık ofisleriyle birlikte İstanbul, Bodrum ve Avrupa
            genelinde hayata geçirdiğimiz özel ölçü yaşam alanları.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] space-y-16 px-4 sm:px-8">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-[28px] border border-[#1C1917]/10 bg-white/80 shadow-sm"
            >
              <div className="grid lg:grid-cols-12">
                <div
                  className={`relative w-full min-w-0 overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[440px] lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#1C1917]/80 px-4 py-1.5 text-xs text-[#F6F4F0] backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-[#C89D7C]" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                      {project.area} • {project.scope}
                    </span>
                    <h2 className="mt-2 font-editorial text-4xl font-medium text-[#1C1917]">
                      {project.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#57534E]">{project.summary}</p>

                    <div className="mt-6 space-y-2.5 border-t border-[#1C1917]/10 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                        Projede Üretilen Parçalar
                      </p>
                      {project.piecesUsed.map((piece) => (
                        <div key={piece} className="flex items-center gap-2 text-xs text-[#57534E]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3F4A3C]" />
                          <span>{piece}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openBespokeDrawer({
                          productName: `${project.title} Benzeri Proje Talebi`,
                          material: project.scope,
                        })
                      }
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                    >
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Projeniz İçin Teklif Alın</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAppointmentOpen(true)}
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#1C1917]/20 bg-white px-5 text-xs font-medium text-[#1C1917] hover:border-[#1C1917] cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#9A6B4C]" />
                      <span>Mimar Görüşmesi</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
