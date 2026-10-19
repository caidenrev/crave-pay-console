import React, { useState } from "react";
import { Link } from "react-router-dom";
import { heroStats, heroWallets, navItems, type NavItem } from "../../content/landing";
import { CraveLogo } from "./CraveLogo";
import { IsoCardStack } from "./IsoCardStack";
import { TileGridBackground } from "./TileGridBackground";

const HeroNav: React.FC = () => {
  const [activeNav, setActiveNav] = useState<string>("Beranda");
  const scrollTo = (item: NavItem) => {
    setActiveNav(item.label);
    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header className="flex items-center justify-between py-2">
      <CraveLogo variant="dark" />

      <nav className="hidden md:flex items-center bg-white/55 backdrop-blur-md border border-white/90 rounded-full p-1.5 shadow-[0_2px_15px_rgba(0,0,0,0.025)]">
        {navItems.map((item) => {
          const isActive = activeNav === item.label;
          return (
            <button
              key={item.label}
              onClick={() => scrollTo(item)}
              className={`px-6 py-2 rounded-full text-[13px] font-medium transition-all duration-200 ${
                isActive ? "bg-white text-[#0F172A] shadow-[0_2px_8px_rgba(0,0,0,0.05)] font-semibold" : "text-[#3A4256] hover:text-[#0F172A]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <Link
        to="/dashboard"
        className="bg-white/95 hover:bg-white text-[#0F172A] border border-gray-200/80 rounded-full px-7 py-2.5 text-[13px] font-medium shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all hover:shadow-md active:scale-95"
      >
        Masuk
      </Link>
    </header>
  );
};

const HeroIntro: React.FC = () => (
  <div className="lg:col-span-4 flex flex-col justify-between z-20">
    <div>
      <p className="text-[#667085] text-[14.5px] leading-[1.6] max-w-[320px] font-normal">
        Buat tagihan QRIS dari aplikasi apa pun, lunas terdeteksi otomatis, dan uang langsung masuk ke ShopeePay tokomu.
      </p>
      <div className="mt-7">
        <Link
          to="/dashboard"
          className="inline-block bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-medium text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_14px_26px_-4px_rgba(110,170,255,0.8)] hover:shadow-[0_16px_30px_-3px_rgba(110,170,255,0.95)] transition-all duration-200 active:translate-y-0.5"
        >
          Mulai Sekarang
        </Link>
      </div>
    </div>

    <div className="mt-16 lg:mt-44 flex items-center gap-4">
      <div className="flex items-center -space-x-3" aria-hidden="true">
        {heroWallets.map((w) => (
          <span
            key={w.t}
            className={`w-12 h-12 rounded-full border-[2.5px] border-white shadow-md ${w.bg} text-white text-[10.5px] font-extrabold flex items-center justify-center`}
          >
            {w.t}
          </span>
        ))}
      </div>
      <div>
        <div className="text-[22px] font-bold text-[#16325B] leading-tight tracking-tight">Semua e-wallet</div>
        <div className="text-[12.5px] text-[#667085] font-normal">dan mobile banking lewat QRIS</div>
      </div>
    </div>
  </div>
);

const HeroStats: React.FC = () => (
  <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-center gap-4 z-20 lg:mt-10">
    {heroStats.map((stat) => (
      <div
        key={stat.label}
        className="w-full sm:w-[192px] py-6 px-5 rounded-[22px] bg-gradient-to-b from-white/95 to-[#F4F6FB]/90 backdrop-blur-md border-[1.5px] border-white shadow-[0_10px_28px_rgba(15,30,70,0.055),inset_0_2px_4px_rgba(255,255,255,1)] text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-0.5"
      >
        <div className="text-[28px] sm:text-[33px] font-bold text-[#16325B] leading-none tracking-[-0.02em]">{stat.value}</div>
        <div className="text-[12.5px] text-[#667085] font-normal mt-2">{stat.label}</div>
      </div>
    ))}
  </div>
);

export const HeroSection: React.FC = () => (
  <section id="home" className="relative bg-[#F1F4FA] overflow-hidden pt-6 pb-20 lg:pb-24">
    <TileGridBackground variant="light" rows={9} cols={14} />

    <div className="relative z-10 max-w-[1220px] mx-auto px-6 sm:px-10">
      <HeroNav />

      <div className="mt-12 lg:mt-16 relative">
        <h1 className="text-[44px] sm:text-[58px] lg:text-[68px] font-semibold text-[#0F172A] leading-[1.11] tracking-[-0.032em] max-w-[760px]">
          QRIS Nominal Pas untuk
          <br />
          Toko & Aplikasimu
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 lg:mt-4">
          <HeroIntro />
          <div className="lg:col-span-5 relative h-[390px] sm:h-[430px] lg:h-[420px] flex items-center justify-center lg:-mt-16 z-10">
            <IsoCardStack />
          </div>
          <HeroStats />
        </div>
      </div>
    </div>
  </section>
);
