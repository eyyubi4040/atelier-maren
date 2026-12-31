import { useEffect, useRef, useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  Plus,
  Minus,
  Calendar,
  Ruler,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Bookmark,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext";
import { formatPrice } from "../data/catalog";

interface NativeDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

function NativeDrawer({ open, onClose, title, subtitle, children }: NativeDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-[480px] bg-[#F6F4F0] p-0 text-[#1C1917] shadow-2xl open:flex open:flex-col border-l border-[#1C1917]/10"
      aria-labelledby="drawer-heading"
    >
      <div className="flex items-start justify-between border-b border-[#1C1917]/10 bg-[#F6F4F0] px-6 py-5">
        <div>
          <h2 id="drawer-heading" className="font-editorial text-2xl font-medium text-[#1C1917]">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-xs text-[#57534E]">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Paneli kapat"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1917]/10 bg-white/80 text-[#1C1917] transition hover:bg-[#1C1917] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
    </dialog>
  );
}

export function GlobalDrawers() {
  const {
    selections,
    removeSelection,
    updateQty,
    clearSelections,
    isSelectionOpen,
    setSelectionOpen,
    isAppointmentOpen,
    setAppointmentOpen,
    isBespokeOpen,
    closeBespokeDrawer,
    bespokePrefill,
    openBespokeDrawer,
    toastMessage,
  } = useAtelier();

  const totalAmount = selections.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Showroom Appointment Form State
  const [apptForm, setApptForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "14:00",
    showroom: "Nişantaşı Showroom (İstanbul)",
    notes: "",
  });
  const [apptResult, setApptResult] = useState<{ code: string; msg: string } | null>(null);
  const [apptLoading, setApptLoading] = useState(false);

  // Bespoke Custom Quote State
  const [bespokeForm, setBespokeForm] = useState({
    name: "",
    phone: "",
    productName: "",
    dimensions: "",
    material: "",
    notes: "",
  });
  const [bespokeResult, setBespokeResult] = useState<{ code: string; msg: string } | null>(null);
  const [bespokeLoading, setBespokeLoading] = useState(false);

  useEffect(() => {
    if (isBespokeOpen) {
      setBespokeResult(null);
      setBespokeForm((prev) => ({
        ...prev,
        productName: bespokePrefill?.productName || prev.productName || "Genel Mekân / Özel Proje",
        material: bespokePrefill?.material || prev.material || "Belçika Keteni / Masif Ceviz",
        dimensions: bespokePrefill?.dimensions || "",
      }));
    }
  }, [isBespokeOpen, bespokePrefill]);

  async function submitAppointment(e: FormEvent) {
    e.preventDefault();
    setApptLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "showroom", ...apptForm }),
      });
      const data = await res.json();
      if (data.ok) {
        setApptResult({ code: data.referenceCode, msg: data.message });
      }
    } finally {
      setApptLoading(false);
    }
  }

  async function submitBespoke(e: FormEvent) {
    e.preventDefault();
    setBespokeLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bespoke",
          ...bespokeForm,
          items: selections.map((s) => ({
            id: s.productId,
            name: s.name,
            finish: s.swatchName,
            qty: s.qty,
          })),
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setBespokeResult({ code: data.referenceCode, msg: data.message });
      }
    } finally {
      setBespokeLoading(false);
    }
  }

  function buildWhatsAppLink() {
    const summary = selections.length
      ? selections
          .map((s) => `• ${s.qty}x ${s.name} (${s.swatchName}) — ${formatPrice(s.price * s.qty)}`)
          .join("\n")
      : "Atelier Maren koleksiyonu hakkında bilgi ve teklif almak istiyorum.";
    const text = encodeURIComponent(
      `Merhaba Atelier Maren,\nAşağıdaki seçkim için özel ölçü ve teslimat bilgisi alabilir miyim?\n\n${summary}`
    );
    return `https://wa.me/902122914242?text=${text}`;
  }

  return (
    <>
      {/* 1. Seçkim / Teklif Listesi Drawer */}
      <NativeDrawer
        open={isSelectionOpen}
        onClose={() => setSelectionOpen(false)}
        title="Seçkim & Teklif Listesi"
        subtitle="Beğendiğiniz parçaları biriktirin; iç mimarımız size özel teslimat ve teklif planı hazırlasın."
      >
        {selections.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ECE8E1] text-[#9A6B4C]">
              <Bookmark className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <p className="mt-5 font-editorial text-2xl text-[#1C1917]">
              Henüz bir parça eklemediniz
            </p>
            <p className="mt-2 max-w-xs text-sm text-[#57534E]">
              Koleksiyonlarımızı veya interaktif oda keşfini inceleyerek beğendiğiniz dokuları
              buraya kaydedebilirsiniz.
            </p>
            <Link
              to="/koleksiyonlar"
              onClick={() => setSelectionOpen(false)}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#1C1917] px-6 text-xs font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C]"
            >
              <span>Koleksiyonları Keşfet</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="space-y-4">
              {selections.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 rounded-2xl border border-[#1C1917]/10 bg-white/75 p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    fetchPriority="low"
                    className="h-24 w-24 shrink-0 rounded-xl object-cover bg-[#ECE8E1]"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/urun/${item.slug}`}
                          onClick={() => setSelectionOpen(false)}
                          className="font-editorial text-lg font-medium leading-tight text-[#1C1917] hover:text-[#9A6B4C]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#57534E]">{item.swatchName}</p>
                        <p className="text-[11px] text-[#78716C]">{item.dimensions}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSelection(item.key)}
                        aria-label={`${item.name} sil`}
                        className="p-1 text-[#78716C] hover:text-[#B45309] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#1C1917]/15 bg-[#F6F4F0]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1C1917] cursor-pointer"
                          aria-label="Azalt"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-medium">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="flex h-7 w-7 items-center justify-center text-[#1C1917] cursor-pointer"
                          aria-label="Artır"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#1C1917]">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-[#1C1917]/10 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                  Tahmini Seçki Toplamı
                </span>
                <span className="font-editorial text-2xl font-semibold text-[#1C1917]">
                  {formatPrice(totalAmount)}
                </span>
              </div>
              <p className="text-xs text-[#57534E]">
                Ücretsiz beyaz eldiven teslimat, yerinde kurulum ve mimari yerleşim dahildir.
              </p>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectionOpen(false);
                    openBespokeDrawer({
                      productName: selections.map((s) => `${s.qty}x ${s.name}`).join(", "),
                      material: selections.map((s) => s.swatchName).join(", "),
                    });
                  }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
                >
                  <Ruler className="h-4 w-4" />
                  <span>Seçki İçin Özel Teklif Al</span>
                </button>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#3F4A3C]/30 bg-[#3F4A3C]/10 text-xs font-semibold text-[#3F4A3C] transition hover:bg-[#3F4A3C] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp İç Mimar Hattına Gönder</span>
                </a>

                <button
                  type="button"
                  onClick={clearSelections}
                  className="text-center text-xs text-[#78716C] hover:text-[#1C1917] pt-1 cursor-pointer"
                >
                  Listeyi Temizle
                </button>
              </div>
            </div>
          </div>
        )}
      </NativeDrawer>

      {/* 2. Showroom Randevu Drawer */}
      <NativeDrawer
        open={isAppointmentOpen}
        onClose={() => {
          setAppointmentOpen(false);
          setApptResult(null);
        }}
        title="Showroom Randevusu"
        subtitle="Nişantaşı showroom'umuzda kumaş ve taş kartelalarını gün ışığında iç mimarımızla inceleyin."
      >
        {apptResult ? (
          <div className="space-y-5 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3F4A3C]/15 text-[#3F4A3C]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                Referans: {apptResult.code}
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#1C1917]">Randevunuz Alındı</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{apptResult.msg}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAppointmentOpen(false);
                setApptResult(null);
              }}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-[#1C1917] px-8 text-xs font-medium text-white cursor-pointer"
            >
              Tamam
            </button>
          </div>
        ) : (
          <form onSubmit={submitAppointment} className="space-y-4">
            <div className="rounded-2xl bg-[#ECE8E1]/75 p-4 text-xs leading-relaxed text-[#57534E]">
              <strong className="text-[#1C1917]">Ücretsiz İç Mimarlık Görüşmesi:</strong> Evinizin
              planını veya oda fotoğrafını yanınızda getirebilirsiniz; yerleşim ve renk uyumunu
              birlikte çalışıyoruz.
            </div>

            <div>
              <label htmlFor="appt-name" className="block text-xs font-medium text-[#1C1917]">
                Ad Soyad *
              </label>
              <input
                id="appt-name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                value={apptForm.name}
                onChange={(e) => setApptForm({ ...apptForm, name: e.target.value })}
                placeholder="Örn. Selin Demir"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
              />
              <p className="field-error mt-1 text-xs text-[#B45309]">
                Lütfen adınızı ve soyadınızı girin.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-phone" className="block text-xs font-medium text-[#1C1917]">
                  Telefon *
                </label>
                <input
                  id="appt-phone"
                  type="tel"
                  required
                  minLength={10}
                  autoComplete="tel"
                  value={apptForm.phone}
                  onChange={(e) => setApptForm({ ...apptForm, phone: e.target.value })}
                  placeholder="05XX XXX XX XX"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
                <p className="field-error mt-1 text-xs text-[#B45309]">
                  Geçerli bir telefon numarası girin.
                </p>
              </div>
              <div>
                <label htmlFor="appt-email" className="block text-xs font-medium text-[#1C1917]">
                  E-posta
                </label>
                <input
                  id="appt-email"
                  type="email"
                  autoComplete="email"
                  value={apptForm.email}
                  onChange={(e) => setApptForm({ ...apptForm, email: e.target.value })}
                  placeholder="selin@ornek.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
                <p className="field-error mt-1 text-xs text-[#B45309]">
                  Geçerli bir e-posta formatı girin.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="appt-date" className="block text-xs font-medium text-[#1C1917]">
                  Tercih Edilen Tarih *
                </label>
                <input
                  id="appt-date"
                  type="date"
                  required
                  value={apptForm.date}
                  onChange={(e) => setApptForm({ ...apptForm, date: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-3.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="appt-time" className="block text-xs font-medium text-[#1C1917]">
                  Saat Aralığı
                </label>
                <select
                  id="appt-time"
                  value={apptForm.time}
                  onChange={(e) => setApptForm({ ...apptForm, time: e.target.value })}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-3.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
                >
                  <option value="11:00">11:00 – 12:30</option>
                  <option value="14:00">14:00 – 15:30</option>
                  <option value="16:30">16:30 – 18:00</option>
                  <option value="18:00">18:00 – 19:30</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="appt-showroom" className="block text-xs font-medium text-[#1C1917]">
                Görüşme Tipi
              </label>
              <select
                id="appt-showroom"
                value={apptForm.showroom}
                onChange={(e) => setApptForm({ ...apptForm, showroom: e.target.value })}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-3.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
              >
                <option value="Nişantaşı Showroom (İstanbul)">Nişantaşı Showroom (Yüz Yüze)</option>
                <option value="Online İç Mimar Video Görüşmesi">Online Video Görüşmesi</option>
                <option value="Eve Kartela & Keşif Ziyareti">Yerinde Keşif & Kartela Ziyareti</option>
              </select>
            </div>

            <div>
              <label htmlFor="appt-notes" className="block text-xs font-medium text-[#1C1917]">
                Mekân veya İlgi Duyduğunuz Parçalar
              </label>
              <textarea
                id="appt-notes"
                rows={3}
                value={apptForm.notes}
                onChange={(e) => setApptForm({ ...apptForm, notes: e.target.value })}
                placeholder="Örn. 35 m² salon için modüler kanepe ve traverten sehpa bakıyoruz..."
                className="mt-1.5 w-full rounded-xl border border-[#1C1917]/15 bg-white p-3.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={apptLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] disabled:opacity-60 cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>{apptLoading ? "Kaydediliyor..." : "Randevuyu Onayla"}</span>
            </button>
            <p className="text-center text-[11px] text-[#78716C]">
              Ücretsiz vale park hizmeti mevcuttur • 2 saat içinde kesin teyit
            </p>
          </form>
        )}
      </NativeDrawer>

      {/* 3. Özel Ölçü & Kumaş Teklif Drawer */}
      <NativeDrawer
        open={isBespokeOpen}
        onClose={closeBespokeDrawer}
        title="Özel Ölçü & Teklif Talebi"
        subtitle="Evinizin santimetresine ve ışık dengesine uygun üretim için 24 saatte net fiyat ve 2B çizim."
      >
        {bespokeResult ? (
          <div className="space-y-5 py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3F4A3C]/15 text-[#3F4A3C]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B4C]">
                Talep No: {bespokeResult.code}
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#1C1917]">Talebiniz İletildi</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{bespokeResult.msg}</p>
            </div>
            <button
              type="button"
              onClick={closeBespokeDrawer}
              className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-[#1C1917] px-8 text-xs font-medium text-white cursor-pointer"
            >
              Sayfaya Dön
            </button>
          </div>
        ) : (
          <form onSubmit={submitBespoke} className="space-y-4">
            <div>
              <label htmlFor="bsp-product" className="block text-xs font-medium text-[#1C1917]">
                İlgilenilen Parça / Konsept
              </label>
              <input
                id="bsp-product"
                type="text"
                value={bespokeForm.productName}
                onChange={(e) => setBespokeForm({ ...bespokeForm, productName: e.target.value })}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bsp-dim" className="block text-xs font-medium text-[#1C1917]">
                  İstenen Ölçü (cm)
                </label>
                <input
                  id="bsp-dim"
                  type="text"
                  value={bespokeForm.dimensions}
                  onChange={(e) => setBespokeForm({ ...bespokeForm, dimensions: e.target.value })}
                  placeholder="Örn. 340 × 110 cm"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="bsp-mat" className="block text-xs font-medium text-[#1C1917]">
                  Kumaş / Ahşap Tercihi
                </label>
                <input
                  id="bsp-mat"
                  type="text"
                  value={bespokeForm.material}
                  onChange={(e) => setBespokeForm({ ...bespokeForm, material: e.target.value })}
                  placeholder="Örn. Yulaf Bukle / Ceviz"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bsp-name" className="block text-xs font-medium text-[#1C1917]">
                  Ad Soyad *
                </label>
                <input
                  id="bsp-name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={bespokeForm.name}
                  onChange={(e) => setBespokeForm({ ...bespokeForm, name: e.target.value })}
                  placeholder="Adınız Soyadınız"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
                <p className="field-error mt-1 text-xs text-[#B45309]">Ad soyad zorunludur.</p>
              </div>
              <div>
                <label htmlFor="bsp-phone" className="block text-xs font-medium text-[#1C1917]">
                  Telefon *
                </label>
                <input
                  id="bsp-phone"
                  type="tel"
                  required
                  minLength={10}
                  autoComplete="tel"
                  value={bespokeForm.phone}
                  onChange={(e) => setBespokeForm({ ...bespokeForm, phone: e.target.value })}
                  placeholder="05XX XXX XX XX"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 text-sm focus:border-[#9A6B4C] focus:outline-none"
                />
                <p className="field-error mt-1 text-xs text-[#B45309]">
                  Geçerli telefon numarası girin.
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="bsp-notes" className="block text-xs font-medium text-[#1C1917]">
                Ek Notlar & Şehir
              </label>
              <textarea
                id="bsp-notes"
                rows={3}
                value={bespokeForm.notes}
                onChange={(e) => setBespokeForm({ ...bespokeForm, notes: e.target.value })}
                placeholder="Teslimat şehri, kat bilgisi veya mimari detayları paylaşabilirsiniz..."
                className="mt-1.5 w-full rounded-xl border border-[#1C1917]/15 bg-white p-3.5 text-sm focus:border-[#9A6B4C] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={bespokeLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0] transition hover:bg-[#9A6B4C] disabled:opacity-60 cursor-pointer"
            >
              <Ruler className="h-4 w-4" />
              <span>{bespokeLoading ? "Gönderiliyor..." : "Ücretsiz Özel Teklif İste"}</span>
            </button>
            <p className="text-center text-[11px] text-[#78716C]">
              Ücretsiz 5’li kumaş & ahşap kartela kutusu talep notunuzla adresinize gönderilir.
            </p>
          </form>
        )}
      </NativeDrawer>

      {/* Subtle Floating Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full border border-white/15 bg-[#1C1917]/95 px-5 py-3 text-xs font-medium text-[#F6F4F0] shadow-2xl backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#C89D7C]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
