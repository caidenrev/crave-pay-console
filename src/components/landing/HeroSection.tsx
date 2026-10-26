import React from "react";
import { Link } from "react-router-dom";
import { heroWallets } from "../../content/landing";
import { WalletIcon } from "../brands";
import { IsoCardStack } from "./IsoCardStack";
import { LandingNav } from "./LandingNav";
import { TileGridBackground } from "./TileGridBackground";

const HeroIntro: React.FC = () => (
  <div className="lg:col-span-4 flex flex-col justify-between z-20">
    <div>
      <p className="text-[#667085] text-[14.5px] leading-[1.6] max-w-[320px] font-normal">
        Buat tagihan QRIS dari aplikasi apa pun, lunas terdeteksi otomatis, dan uang langsung masuk ke ShopeePay tokomu.
      </p>
      <div className="mt-7">
        <Link
          to="/minta-akses"
          className="inline-block bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-medium text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_14px_26px_-4px_rgba(110,170,255,0.8)] hover:shadow-[0_16px_30px_-3px_rgba(110,170,255,0.95)] transition-all duration-200 active:translate-y-0.5"
        >
          Mulai Sekarang
        </Link>
      </div>
    </div>

    <div className="mt-16 lg:mt-44 flex items-center gap-4">
      <div className="flex items-center -space-x-3" aria-hidden="true">
        {heroWallets.map((id) => (
          <WalletIcon key={id} id={id} size={48} className="border-[2.5px] border-white shadow-md bg-white" />
        ))}
      </div>
      <div>
        <div className="text-[22px] font-bold text-[#16325B] leading-tight tracking-tight">Semua e-wallet</div>
        <div className="text-[12.5px] text-[#667085] font-normal">dan mobile banking lewat QRIS</div>
      </div>
    </div>
  </div>
);

export const HeroSection: React.FC = () => (
  <section id="home" className="relative bg-[#F1F4FA] overflow-hidden pt-6 pb-20 lg:pb-24">
    <TileGridBackground variant="light" rows={9} cols={14} />

    <div className="relative z-10 max-w-[1220px] mx-auto px-6 sm:px-10">
      <LandingNav />

      <div className="mt-12 lg:mt-16 relative">
        <h1 className="text-[44px] sm:text-[58px] lg:text-[68px] font-semibold text-[#0F172A] leading-[1.11] tracking-[-0.032em] max-w-[760px]">
          QRIS Nominal Pas untuk
          <br />
          Toko & Aplikasimu
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6 lg:mt-4">
          <HeroIntro />
          <div className="lg:col-span-8 relative h-[560px] sm:h-[580px] lg:h-[520px] flex items-center justify-center lg:justify-end lg:pr-24 lg:-mt-40 z-10">
            <IsoCardStack />
          </div>
        </div>
      </div>
    </div>
  </section>
);
