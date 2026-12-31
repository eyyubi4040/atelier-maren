import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";
import { useAtelier } from "../context/AtelierContext";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { setAppointmentOpen, openBespokeDrawer } = useAtelier();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
      setSubscribed(true);
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="border-t border-[#1C1917]/10 bg-[#1C1917] text-[#F6F4F0]">
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <Link
                to="/"
                className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D7C] rounded-lg"
                aria-label="Atelier Maren Ana Sayfa"
              >
                <BrandLogo variant="light" size="lg" />
              </Link>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#D6CFC3]">
              Doğal masif ahşap, honlanmış Denizli traverteni ve Belçika ketenini zamansız
              mimari oranlarla buluşturuyoruz. İstanbul atölyemizden nesiller boyu yaşayan
              mekânlar.
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-[#D6CFC3]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89D7C]" />
                <span>Teşvikiye Cd. No: 42, Nişantaşı, Şişli / İstanbul</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C89D7C]" />
                <a href="tel:+902122914242" className="hover:text-white transition">
                  +90 (212) 291 42 42
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C89D7C]" />
                <span>Pazartesi – Cumartesi: 10:00 – 19:30</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B9A6]">
                Koleksiyon
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D6CFC3]">
                <li>
                  <Link to="/koleksiyonlar?kategori=oturma" className="hover:text-white transition">
                    Oturma Grupları
                  </Link>
                </li>
                <li>
                  <Link to="/koleksiyonlar?kategori=yemek" className="hover:text-white transition">
                    Yemek Odaları
                  </Link>
                </li>
                <li>
                  <Link to="/koleksiyonlar?kategori=yatak" className="hover:text-white transition">
                    Yatak Odaları
                  </Link>
                </li>
                <li>
                  <Link to="/koleksiyonlar?kategori=tamamlayici" className="hover:text-white transition">
                    Tamamlayıcılar
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B9A6]">
                Stüdyo
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D6CFC3]">
                <li>
                  <Link to="/mekanlar" className="hover:text-white transition">
                    Mekân Konseptleri
                  </Link>
                </li>
                <li>
                  <Link to="/projeler" className="hover:text-white transition">
                    Mimari Projeler
                  </Link>
                </li>
                <li>
                  <Link to="/malzemeler" className="hover:text-white transition">
                    Malzeme Kartelası
                  </Link>
                </li>
                <li>
                  <Link to="/showroom" className="hover:text-white transition">
                    Nişantaşı Showroom
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B9A6]">
                Hizmetler
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D6CFC3]">
                <li>
                  <button
                    type="button"
                    onClick={() => openBespokeDrawer()}
                    className="text-left hover:text-white transition cursor-pointer"
                  >
                    Özel Ölçü Üretim
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setAppointmentOpen(true)}
                    className="text-left hover:text-white transition cursor-pointer"
                  >
                    Ücretsiz Yerleşim
                  </button>
                </li>
                <li>
                  <Link to="/malzemeler" className="hover:text-white transition">
                    Kartela Kutusu
                  </Link>
                </li>
                <li>
                  <Link to="/showroom" className="hover:text-white transition">
                    5 Yıl Garanti
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Editorial Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B9A6]">
              Editoryal Bülten & Koleksiyon Defteri
            </h3>
            <p className="text-sm leading-relaxed text-[#D6CFC3]">
              Yeni sezon kapsül parçaları, tamamlanan mimari projeler ve Nişantaşı atölye
              davetleri için ayda bir yayınlanan bültenimize katılın.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-3 rounded-2xl border border-[#3F4A3C] bg-[#3F4A3C]/25 p-4 text-sm text-[#E6DFD3]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A7C4A0]" />
                <span>Kaydınız tamamlandı. Yeni sezon kataloğumuz e-postanıza iletilecektir.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label htmlFor="footer-email" className="sr-only">
                  E-posta adresiniz
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="footer-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@alanadiniz.com"
                    className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 focus:border-[#C89D7C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Bültene abone ol"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9A6B4C] text-white transition hover:bg-[#B27E5B] disabled:opacity-60 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-[11px] text-[#A8A29E]">
                  İstediğiniz an tek tıkla ayrılabilirsiniz. Spam göndermiyoruz.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A8A29E] sm:flex-row">
          <p>© {new Date().getFullYear()} Atelier Maren Mobilya & İç Mimarlık. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-6">
            <span>FSC Sertifikalı Masif Ahşap</span>
            <span>•</span>
            <span>Ücretsiz Beyaz Eldiven Teslimat</span>
            <span>•</span>
            <span>5 Yıl Garanti</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
