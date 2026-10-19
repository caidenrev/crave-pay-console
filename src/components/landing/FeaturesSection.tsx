import React from "react";
import { ChartIllustration, CoinsIllustration, NetworkIllustration, QrIllustration, ShieldIllustration } from "./FeatureIllustrations";
import { TileGridBackground } from "./TileGridBackground";

/** Kartu bento navy: judul, deskripsi, dan area ilustrasi. */
export const BentoCard: React.FC<{ title: string; body: string; children: React.ReactNode }> = ({ title, body, children }) => (
  <div className="rounded-[22px] bg-[#22427A]/85 backdrop-blur-sm border border-white/10 p-6 shadow-xl flex flex-col justify-between">
    <div>
      <h3 className="text-[17px] font-semibold text-white">{title}</h3>
      <p className="text-[12px] text-blue-100/65 leading-[1.55] mt-1.5">{body}</p>
    </div>
    <div className="mt-5 h-[185px] rounded-[16px] bg-[#34558E]/75 border border-white/5 flex items-center justify-center">{children}</div>
  </div>
);

export const FeaturesSection: React.FC = () => (
  <section id="features" className="relative bg-[#16325B] py-24 overflow-hidden text-white">
    <TileGridBackground variant="dark" rows={10} cols={14} />

    <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <span className="text-[12px] font-medium text-blue-200/70 tracking-wide">Fitur</span>
          <h2 className="text-[32px] sm:text-[38px] font-semibold text-white leading-[1.18] tracking-[-0.02em] mt-1.5">
            Semua yang Kamu Butuhkan
            <br />
            untuk Menerima QRIS
          </h2>
        </div>
        <p className="text-[13px] text-blue-100/70 leading-[1.6] max-w-[390px]">
          Dari QR bernominal pas sampai deteksi pembayaran otomatis, semuanya berjalan tanpa kamu perlu mengecek mutasi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BentoCard title="Sesi Terenkripsi" body="Login Shopee disimpan terenkripsi di gateway dan diperbarui otomatis tanpa OTP ulang.">
          <ShieldIllustration />
        </BentoCard>
        <BentoCard title="QRIS Nominal Pas" body="QR dibuat dari QRIS statis tokomu dengan nominal terkunci. Pelanggan tinggal scan.">
          <QrIllustration />
        </BentoCard>
        <BentoCard title="Uang Langsung ke Tokomu" body="Pembayaran masuk ke ShopeePay merchant-mu sendiri, tidak lewat rekening kami.">
          <CoinsIllustration />
        </BentoCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[765px] mx-auto mt-6">
        <BentoCard title="Dashboard & Analitik" body="Lihat volume, tingkat bayar, dan tagihan yang menunggu dari satu dashboard.">
          <ChartIllustration />
        </BentoCard>
        <BentoCard title="API & Webhook" body="Dua endpoint untuk buat tagihan dan cek status, dengan key terpisah untuk test dan live.">
          <NetworkIllustration />
        </BentoCard>
      </div>
    </div>
  </section>
);
