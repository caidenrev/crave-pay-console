import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { navItems, type NavItem } from "../../content/landing";
import { CraveLogo } from "./CraveLogo";

/** Batas scroll (px) saat navbar berubah jadi kapsul menempel. */
const COMPACT_AFTER = 80;
/** Section dianggap aktif bila bagian atasnya sudah melewati garis ini. */
const SPY_LINE = 140;

/**
 * Navbar landing yang "berevolusi": di atas halaman tampil seperti biasa
 * (logo – kapsul menu – Masuk); setelah di-scroll, kapsul melebar membungkus
 * logo dan tombol Masuk lalu menempel di atas layar.
 */
export const LandingNav: React.FC = () => {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string>(navItems[0]!.label);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > COMPACT_AFTER);
      // scroll spy: menu aktif mengikuti section yang sedang dibaca
      let current = navItems[0]!.label;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= SPY_LINE) current = item.label;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (item: NavItem) => {
    setActive(item.label);
    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* pengganti tempat navbar di alur halaman, supaya isi hero tidak bergeser */}
      <div aria-hidden="true" className="h-[57.5px] md:h-[65.5px]" />

      {/* di-portal ke <body>: di dalam hero, z-index navbar terkurung lapisan hero
          dan tertimpa section di bawahnya */}
      {createPortal(
      <header className={`fixed inset-x-0 z-[100] flex justify-center pointer-events-none transition-[top] duration-500 ease-out ${compact ? "top-3" : "top-6"}`}>
        <div
          className={`pointer-events-auto flex items-center justify-between border rounded-full transition-all duration-500 ease-out ${
            compact
              ? "w-[calc(100%-2rem)] max-w-[900px] bg-white/80 backdrop-blur-xl border-white shadow-[0_12px_40px_rgba(15,30,70,0.12)] pl-4 pr-1.5 py-1.5"
              : "w-full max-w-[1220px] bg-transparent border-transparent shadow-none px-6 sm:px-10 py-2"
          }`}
        >
          <CraveLogo variant="dark" compact={compact} />

          <nav
            aria-label="Navigasi halaman"
            className={`hidden md:flex items-center rounded-full border transition-all duration-500 ease-out ${
              compact
                ? "p-0.5 bg-transparent border-transparent shadow-none"
                : "p-1.5 bg-white/55 backdrop-blur-md border-white/90 shadow-[0_2px_15px_rgba(0,0,0,0.025)]"
            }`}
          >
            {navItems.map((item) => {
              const isActive = active === item.label;
              return (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item)}
                  aria-current={isActive ? "true" : undefined}
                  className={`py-2 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${compact ? "px-4" : "px-6"} ${
                    isActive
                      ? `${compact ? "bg-[#EEF2F9]" : "bg-white"} text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,0.05)] font-semibold`
                      : "text-[#3A4256] hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <Link
            to="/dashboard"
            className={`rounded-full text-[13px] font-medium transition-all duration-500 active:scale-95 ${
              compact
                ? "bg-[#16325B] hover:bg-[#0F2547] text-white border border-[#16325B] px-6 py-2.5 shadow-[0_6px_16px_rgba(22,50,91,0.25)]"
                : "bg-white/95 hover:bg-white text-[#0F172A] border border-gray-200/80 px-7 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-md"
            }`}
          >
            Masuk
          </Link>
        </div>
      </header>,
      document.body,
      )}
    </>
  );
};
