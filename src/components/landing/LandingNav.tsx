import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navItems } from "../../content/landing";
import { scrollToTarget } from "../../lib/smoothScroll";
import { CraveLogo } from "./CraveLogo";

/** Section dianggap aktif bila bagian atasnya sudah melewati garis ini. */
const SPY_LINE = 140;
const ACCENT = "#2D3FE7";

const floatingShadow =
  "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Tombol garis menu yang berputar jadi silang (sama seperti landing Crave). */
function MenuToggle({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} className="relative flex items-center justify-center text-[#0F172A] cursor-pointer">
      <svg viewBox="0 0 32 32" className={`h-7 w-7 transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${open ? "-rotate-45" : ""}`}>
        <path
          className="fill-none stroke-current stroke-[3] [stroke-linecap:round] [stroke-linejoin:round] transition-all duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ strokeDasharray: open ? "20 300" : "12 63", strokeDashoffset: open ? "-32.42" : "0" }}
          d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
        />
        <path className="fill-none stroke-current stroke-[3] [stroke-linecap:round] [stroke-linejoin:round]" d="M7 16 27 16" />
      </svg>
    </button>
  );
}

/**
 * Navbar landing mengikuti landing Crave: di atas halaman transparan, setelah
 * di-scroll mengecil jadi kapsul putih mengambang. Menu kapital bernomor dengan
 * sorotan yang mengikuti kursor; di ponsel menu besar bernomor.
 */
export const LandingNav: React.FC = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  // scroll spy: nomor menu aktif mengikuti section yang sedang dibaca
  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      navItems.forEach((item, i) => {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= SPY_LINE) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      {/* pengganti tempat navbar di alur halaman, supaya isi hero tidak bergeser */}
      <div aria-hidden="true" className="h-[64px]" />

      {/* di-portal ke <body>: di dalam hero, z-index navbar terkurung lapisan hero */}
      {createPortal(
        <div className="fixed inset-x-0 top-2.5 z-[100] w-full pointer-events-none">
          {/* desktop */}
          <motion.div
            animate={{
              backdropFilter: scrolled ? "blur(10px)" : "none",
              boxShadow: scrolled ? floatingShadow : "none",
              width: scrolled ? "80%" : "100%",
              y: scrolled ? 10 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 50 }}
            style={{ minWidth: 800 }}
            className={`pointer-events-auto relative mx-auto hidden lg:flex w-full max-w-[1220px] flex-row items-center justify-between px-6 py-3.5 transition-colors duration-300 ${
              scrolled ? "bg-white/90 rounded-full" : "bg-transparent rounded-b-2xl"
            }`}
          >
            <div className="relative z-20">
              <CraveLogo variant="dark" compact={scrolled} />
            </div>

            <nav aria-label="Navigasi halaman" onMouseLeave={() => setHovered(null)} className="absolute inset-0 flex items-center justify-center gap-1 text-[13px]">
              <LayoutGroup>
                {navItems.map((item, i) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHovered(i)}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.href);
                    }}
                    aria-current={active === i ? "true" : undefined}
                    className="relative px-4 py-2 z-10"
                  >
                    {hovered === i && (
                      <motion.span
                        layoutId="cp-nav-hover"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className={`absolute inset-0 rounded-full -z-10 ${scrolled ? "bg-[#EEF1FF]" : "bg-white/70"}`}
                      />
                    )}
                    <span className="relative flex items-start">
                      <span className={`font-black uppercase tracking-tight ${active === i ? "text-[#0F172A]" : "text-[#334155]"}`}>{item.label}</span>
                      <span className="text-[10px] font-bold ml-0.5 mt-0.5" style={{ color: active === i || scrolled ? ACCENT : "#94A3B8" }}>
                        {num(i)}
                      </span>
                    </span>
                  </a>
                ))}
              </LayoutGroup>
            </nav>

            <div className="relative z-20 flex items-center gap-2">
              <Link to="/masuk" className="px-4 py-2 rounded-full text-[13px] font-bold text-[#16325B] hover:-translate-y-0.5 transition duration-200">
                Masuk
              </Link>
              <Link
                to="/minta-akses"
                className="px-5 py-2 rounded-full text-[13px] font-bold bg-[#16325B] text-white hover:-translate-y-0.5 transition duration-200 shadow-[0_6px_16px_rgba(22,50,91,0.25)]"
              >
                Minta Akses
              </Link>
            </div>
          </motion.div>

          {/* ponsel & tablet */}
          <motion.div
            animate={{
              backdropFilter: scrolled || mobileOpen ? "blur(10px)" : "none",
              boxShadow: scrolled || mobileOpen ? floatingShadow : "none",
              width: scrolled || mobileOpen ? "92%" : "100%",
              paddingLeft: scrolled || mobileOpen ? 14 : 20,
              paddingRight: scrolled || mobileOpen ? 14 : 20,
              borderRadius: scrolled || mobileOpen ? (mobileOpen ? 24 : 32) : 0,
              y: scrolled || mobileOpen ? 10 : 0,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 50 }}
            className={`pointer-events-auto relative mx-auto flex lg:hidden w-full flex-col py-3 overflow-hidden transition-colors ${
              scrolled || mobileOpen ? "bg-white/95" : "bg-transparent"
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <CraveLogo variant="dark" compact />
              {scrolled || mobileOpen ? (
                <MenuToggle open={mobileOpen} onClick={() => setMobileOpen((v) => !v)} />
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/minta-akses" className="px-4 py-1.5 rounded-full text-[12px] font-bold border border-[#16325B]/40 text-[#16325B]">
                    Minta Akses
                  </Link>
                  <MenuToggle open={false} onClick={() => setMobileOpen(true)} />
                </div>
              )}
            </div>

            <AnimatePresence>
              {mobileOpen && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="w-full">
                  <motion.div
                    className="flex flex-col gap-1 pt-5 pb-2"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={{ visible: { transition: { staggerChildren: 0.07 } }, hidden: { transition: { staggerChildren: 0.04, staggerDirection: -1 } } }}
                  >
                    {navItems.map((item, i) => (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }}
                        onClick={(e) => {
                          e.preventDefault();
                          go(item.href);
                        }}
                        className="flex items-start py-1.5 text-[#0F172A] hover:text-[#2D3FE7] transition-colors"
                      >
                        <span className="text-[34px] sm:text-[44px] font-black uppercase tracking-tighter leading-none">{item.label}</span>
                        <span className="text-[13px] font-semibold ml-1 mt-1" style={{ color: ACCENT }}>
                          {num(i)}
                        </span>
                      </motion.a>
                    ))}
                    <motion.div
                      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }}
                      className="mt-3 grid grid-cols-2 gap-2"
                    >
                      <Link to="/masuk" className="py-2.5 rounded-full text-center text-[13px] font-bold border border-[#16325B]/30 text-[#16325B]">
                        Masuk
                      </Link>
                      <Link to="/minta-akses" className="py-2.5 rounded-full text-center text-[13px] font-bold bg-[#16325B] text-white">
                        Minta Akses
                      </Link>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>,
        document.body,
      )}
    </>
  );
};
