import { useState, FormEvent } from "react";
import { MapPin, Phone, Clock, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { MEDIA } from "../data/catalog";

export function ShowroomPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "14:00",
    showroom: "Nişantaşı Showroom (İstanbul)",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ code: string; msg: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "showroom", ...form }),
      });
      const data = await res.json();
      if (data.ok) {
        setResult({ code: data.referenceCode, msg: data.message });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pt-[68px]">
      <section className="border-b border-[#1C1917]/10 bg-[#ECE8E1]/65 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6B4C]">
            Nişantaşı, İstanbul
          </p>
          <h1 className="mt-3 font-editorial text-5xl font-medium leading-[1.08] text-[#1C1917] sm:text-6xl">
            Atelier Maren Showroom
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:text-base">
            Tüm imza parçalarımızı gerçek gün ışığında deneyimleyin; iç mimar ekibimizle kahve
            eşliğinde evinizin yerleşim planını ve doku paletini birlikte kurgulayalım.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-4 sm:px-8 lg:grid-cols-12">
          {/* Left Showroom Visual & Info */}
          <div className="space-y-8 lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#1C1917]/10 aspect-[16/10] shadow-md">
              <img
                src={MEDIA.roomInteractive}
                alt="Atelier Maren Nişantaşı Showroom iç mekanı"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#1C1917]/10 bg-white/80 p-5">
                <MapPin className="h-5 w-5 text-[#9A6B4C]" />
                <h2 className="mt-3 font-sans text-sm font-semibold text-[#1C1917]">Adres</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Teşvikiye Caddesi No: 42, Kat: 1, Nişantaşı, Şişli / İstanbul (Ücretsiz Vale)
                </p>
              </div>
              <div className="rounded-2xl border border-[#1C1917]/10 bg-white/80 p-5">
                <Clock className="h-5 w-5 text-[#9A6B4C]" />
                <h2 className="mt-3 font-sans text-sm font-semibold text-[#1C1917]">
                  Ziyaret Saatleri
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Pazartesi – Cumartesi: 10:00 – 19:30
                  <br />
                  Pazar: Özel randevu ile açık
                </p>
              </div>
              <div className="rounded-2xl border border-[#1C1917]/10 bg-white/80 p-5">
                <Phone className="h-5 w-5 text-[#9A6B4C]" />
                <h2 className="mt-3 font-sans text-sm font-semibold text-[#1C1917]">
                  Direkt Mimar Hattı
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  <a href="tel:+902120000000" className="hover:text-[#1C1917] transition">
                    +90 (212) 000 00 00
                  </a>
                  <br />
                  atelier@ateliermaren.com
                </p>
              </div>
              <div className="rounded-2xl border border-[#1C1917]/10 bg-white/80 p-5">
                <Sparkles className="h-5 w-5 text-[#9A6B4C]" />
                <h2 className="mt-3 font-sans text-sm font-semibold text-[#1C1917]">
                  Ücretsiz Yerleşim
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Oda ölçü veya krokilerinizle geldiğinizde 2B yerleşim önerisi hazırlıyoruz.
                </p>
              </div>
            </div>
          </div>

          {/* Right Embedded Booking Form */}
          <div className="rounded-[28px] border border-[#1C1917]/10 bg-white/85 p-7 sm:p-10 shadow-sm lg:col-span-6">
            {result ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3F4A3C]/15 text-[#3F4A3C]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                  Referans: {result.code}
                </p>
                <h2 className="font-editorial text-4xl text-[#1C1917]">
                  Ziyaretiniz İçin Hazırlanıyoruz
                </h2>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[#57534E]">
                  {result.msg}
                </p>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="mt-4 inline-flex h-11 items-center rounded-full bg-[#1C1917] px-7 text-xs font-medium text-white cursor-pointer"
                >
                  Yeni Randevu Oluştur
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                    Birebir Deneyim
                  </p>
                  <h2 className="mt-1 font-editorial text-3xl font-medium text-[#1C1917]">
                    Showroom Randevusu Planlayın
                  </h2>
                </div>

                <div>
                  <label htmlFor="sr-name" className="block text-xs font-medium text-[#1C1917]">
                    Ad Soyad *
                  </label>
                  <input
                    id="sr-name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Örn. Emre Kaya"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 px-4 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                  />
                  <p className="field-error mt-1 text-xs text-[#B45309]">Ad soyad zorunludur.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="sr-phone" className="block text-xs font-medium text-[#1C1917]">
                      Telefon *
                    </label>
                    <input
                      id="sr-phone"
                      type="tel"
                      required
                      minLength={10}
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="05XX XXX XX XX"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 px-4 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                    />
                    <p className="field-error mt-1 text-xs text-[#B45309]">
                      Geçerli telefon numarası girin.
                    </p>
                  </div>
                  <div>
                    <label htmlFor="sr-email" className="block text-xs font-medium text-[#1C1917]">
                      E-posta
                    </label>
                    <input
                      id="sr-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="emre@ornek.com"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 px-4 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                    />
                    <p className="field-error mt-1 text-xs text-[#B45309]">
                      Geçerli e-posta adresi girin.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-date" className="block text-xs font-medium text-[#1C1917]">
                      Tarih *
                    </label>
                    <input
                      id="sr-date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 px-3.5 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sr-time" className="block text-xs font-medium text-[#1C1917]">
                      Saat
                    </label>
                    <select
                      id="sr-time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 px-3.5 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                    >
                      <option value="11:00">11:00 – 12:30</option>
                      <option value="14:00">14:00 – 15:30</option>
                      <option value="16:30">16:30 – 18:00</option>
                      <option value="18:00">18:00 – 19:30</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="sr-notes" className="block text-xs font-medium text-[#1C1917]">
                    İlgi Duyduğunuz Oda / Parçalar
                  </label>
                  <textarea
                    id="sr-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Örn. Yeni taşındığımız salon için Sora kanepe ve Arden yemek masası..."
                    className="mt-1.5 w-full rounded-xl border border-[#1C1917]/15 bg-[#F6F4F0]/50 p-3.5 text-sm focus:border-[#9A6B4C] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] disabled:opacity-60 cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{loading ? "Gönderiliyor..." : "Ücretsiz Randevu Oluştur"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
