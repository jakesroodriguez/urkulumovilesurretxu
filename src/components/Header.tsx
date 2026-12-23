import { useEffect, useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo-urkulu.png";
import { useLanguage, TranslationKey } from "@/context/LanguageContext";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isExtended, setIsExtended] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks: { label: string; href: string; key: TranslationKey }[] = [
    { label: "Servicios", href: "#servicios", key: "nav_servicios" },
    { label: "Ubicación", href: "#ubicacion", key: "nav_ubicacion" },
    { label: "Opiniones", href: "#opiniones", key: "nav_opiniones" },
    { label: "Productos", href: "#novedades", key: "nav_productos" },
  ];

  return (
    <>
      <header
        className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-700 ease-out ${
          scrolled ? "top-2 md:top-3" : "top-3 md:top-4"
        }`}
      >
        <motion.div
          layout
          className={`relative flex items-center justify-between gap-2 rounded-full border border-white/20 bg-gradient-to-b from-white/10 via-white/5 to-transparent backdrop-blur-3xl backdrop-saturate-200 transition-all duration-500 ${
            scrolled ? "py-2 px-3.5" : "py-2.5 px-4"
          } overflow-hidden`}
          style={{
            boxShadow:
              "inset 0 1px 0 0 rgba(255,255,255,0.35), inset 0 -1px 0 0 rgba(255,255,255,0.08), 0 24px 60px -20px rgba(0,0,0,0.55)",
            borderImage:
              "linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.05), rgba(255,255,255,0.2)) 1",
          }}
        >
          {/* Liquid glass highlight — sheen that slides across */}
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <span
              className="absolute -top-1/2 -left-1/2 h-[200%] w-[200%] rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent blur-3xl animate-[sheen_8s_ease-in-out_infinite]"
              style={{
                transform: "rotate(-45deg) translate3d(-30%, -30%, 0)",
              }}
            />
          </span>

          {/* Logo + brand */}
          <motion.a
            layout
            href="#"
            className="relative flex items-center gap-2 shrink-0"
          >
            <div className="relative w-8 h-8 shrink-0 flex items-center justify-center">
              <img
                src={logo}
                alt="Urkulu Móviles"
                className="w-12 h-12 max-w-none rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.35)] object-cover border border-white/20"
              />
            </div>
            <AnimatePresence mode="popLayout">
              {isExtended && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.25 }}
                  className="font-heading text-sm font-bold tracking-tight text-white overflow-hidden whitespace-nowrap hidden sm:inline ml-2 mr-1.5"
                >
                  Urkulu
                </motion.span>
              )}
            </AnimatePresence>
          </motion.a>

          {/* Desktop nav */}
          <AnimatePresence>
            {isExtended && (
              <motion.nav
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25 }}
                className="relative hidden items-center md:flex overflow-hidden whitespace-nowrap"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="relative rounded-full px-3 py-1.5 text-[12px] font-medium text-white/70 transition-all duration-250 hover:bg-white/12 hover:text-white font-body"
                  >
                    {t(link.key)}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          <motion.div layout className="flex items-center gap-1 shrink-0">
            {/* CTA pill */}
            <AnimatePresence>
              {isExtended && (
                <motion.a
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  href="#contactar"
                  className="relative ml-0.5 hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-ocean-deep transition-all duration-250 hover:scale-[1.02] hover:bg-white/90 md:inline-flex font-body overflow-hidden whitespace-nowrap shadow-[0_4px_12px_rgba(255,255,255,0.25)]"
                >
                  {t("contactar")}
                </motion.a>
              )}
            </AnimatePresence>

            {/* Language Picker */}
            <motion.div layout className="flex items-center gap-0 rounded-full bg-white/10 border border-white/20 p-0.5 backdrop-blur-sm">
              <button
                onClick={() => setLanguage("es")}
                className={`rounded-full px-2 py-1 text-[10px] font-extrabold tracking-wider transition-all duration-250 ${
                  language === "es"
                    ? "bg-gradient-to-r from-primary to-primary-glow text-white shadow-md scale-105"
                    : "text-white/45 hover:text-white/75"
                }`}
              >
                CAST
              </button>
              <button
                onClick={() => setLanguage("eu")}
                className={`rounded-full px-2 py-1 text-[10px] font-extrabold tracking-wider transition-all duration-250 ${
                  language === "eu"
                    ? "bg-gradient-to-r from-primary to-primary-glow text-white shadow-md scale-105"
                    : "text-white/45 hover:text-white/75"
                }`}
              >
                EUS
              </button>
            </motion.div>

            {/* Mobile toggle */}
            <AnimatePresence>
              {isExtended && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative ml-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Menú"
                >
                  {mobileOpen ? <X size={16} /> : <Menu size={16} />}
                </motion.button>
              )}
            </AnimatePresence>

            {/* Expand/Collapse Arrow */}
            <motion.button
              layout
              onClick={() => {
                setIsExtended(!isExtended);
                if (isExtended) {
                  setMobileOpen(false);
                }
              }}
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-primary to-primary-glow text-white shadow-md transition-all hover:scale-105 active:scale-95"
              aria-label={isExtended ? "Contraer menú" : "Expandir menú"}
            >
              <motion.div
                animate={{ rotate: isExtended ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                <ChevronRight size={16} />
              </motion.div>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Mobile dropdown */}
        {mobileOpen && isExtended && (
          <div
            className="absolute left-1/2 top-full mt-2 w-[min(92vw,340px)] -translate-x-1/2 rounded-3xl border border-white/20 bg-black/60 p-2 shadow-2xl backdrop-blur-3xl backdrop-saturate-200 md:hidden animate-fade-in"
            style={{
              boxShadow:
                "inset 0 1px 0 0 rgba(255,255,255,0.15), 0 24px 60px -20px rgba(0,0,0,0.55)",
            }}
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-3.5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white font-body"
                >
                  {t(link.key)}
                </a>
              ))}
              <a
                href="#contactar"
                onClick={() => setMobileOpen(false)}
                className="mt-1 rounded-2xl bg-white px-3.5 py-2.5 text-center text-sm font-semibold text-ocean-deep transition-colors hover:bg-white/90 font-body"
              >
                {t("contactar")}
              </a>
            </nav>
          </div>
        )}
      </header>

      <style>{`
        @keyframes sheen {
          0% { transform: rotate(-45deg) translate3d(-110%, -110%, 0); }
          40%, 60% { transform: rotate(-45deg) translate3d(110%, 110%, 0); }
          100% { transform: rotate(-45deg) translate3d(-110%, -110%, 0); }
        }
      `}</style>
    </>
  );
};

export default Header;
