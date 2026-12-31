import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Bookmark, Calendar, ArrowUpRight, Camera } from "lucide-react";
import { useAtelier } from "../context/AtelierContext";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { to: "/koleksiyonlar", label: "Koleksiyonlar" },
  { to: "/mekanlar", label: "Mekânlar" },
  { to: "/projeler", label: "Projeler" },
  { to: "/malzemeler", label: "Malzemeler" },
  { to: "/showroom", label: "Showroom" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { selections, setSelectionOpen, setAppointmentOpen, openARStudio } = useAtelier();

  const totalCount = selections.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F4F0]/90 backdrop-blur-md border-b border-[#1C1917]/10 py-3"
            : "bg-[#F6F4F0]/70 backdrop-blur-sm border-b border-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group inline-flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6B4C] rounded-lg"
            aria-label="Atelier Maren Ana Sayfa"
          >
            <BrandLogo variant="dark" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Ana menü" className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-9">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#1C1917]"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#9A6B4C]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => openARStudio("sora-sofa", 0)}
              title="Kamerayla Odamda Gör (3D AR)"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-auto items-center justify-center gap-1.5 rounded-full border border-[#9A6B4C]/35 bg-[#9A6B4C]/10 sm:px-3 xl:px-3.5 text-xs font-medium text-[#7D5439] transition hover:bg-[#9A6B4C] hover:text-white cursor-pointer"
              aria-label="Kamerayla Odamda Gör (3D AR)"
            >
              <Camera className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
              <span className="hidden xl:inline whitespace-nowrap">Odamda Gör</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectionOpen(true)}
              className="relative inline-flex h-9 w-9 sm:h-10 sm:w-auto items-center justify-center gap-2 rounded-full border border-[#1C1917]/15 bg-white/75 sm:px-3.5 text-xs font-medium text-[#1C1917] transition hover:border-[#9A6B4C]/50 hover:bg-white cursor-pointer"
              aria-label={`Seçkim (${totalCount} parça)`}
            >
              <Bookmark className="h-4 w-4 text-[#9A6B4C]" strokeWidth={1.75} />
              <span className="hidden lg:inline">Seçkim</span>
              <span className="absolute -right-1 -top-1 sm:static inline-flex h-4 min-w-4 sm:h-5 sm:min-w-5 items-center justify-center rounded-full bg-[#1C1917] px-1 sm:px-1.5 text-[10px] sm:text-[11px] font-semibold text-[#F6F4F0]">
                {totalCount}
              </span>
            </motion.button>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setAppointmentOpen(true)}
              className="hidden lg:inline-flex h-10 items-center gap-2 rounded-full bg-[#1C1917] px-4 xl:px-5 text-xs font-medium tracking-[0.03em] whitespace-nowrap text-[#F6F4F0] transition hover:bg-[#9A6B4C] cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Showroom Randevusu</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C1917]/15 bg-white/70 text-[#1C1917] md:hidden cursor-pointer"
              aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed inset-x-0 top-[68px] z-30 border-b border-[#1C1917]/10 bg-[#F6F4F0]/98 backdrop-blur-lg px-6 py-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "bg-[#ECE8E1] text-[#1C1917]"
                        : "text-[#57534E] hover:bg-[#ECE8E1]/60 hover:text-[#1C1917]"
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-5 pt-5 border-t border-[#1C1917]/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openARStudio("sora-sofa", 0);
                }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#9A6B4C]/40 bg-[#9A6B4C]/12 text-sm font-semibold text-[#7D5439]"
              >
                <Camera className="h-4 w-4" />
                <span>Kamerayla Odamda Gör (3D AR)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAppointmentOpen(true);
                }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] text-sm font-medium text-[#F6F4F0]"
              >
                <Calendar className="h-4 w-4" />
                <span>Showroom Randevusu Al</span>
              </button>
              <p className="text-center text-xs text-[#57534E]">
                Nişantaşı Showroom • Teşvikiye Cd. No: 42 • 10:00 – 19:30
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
