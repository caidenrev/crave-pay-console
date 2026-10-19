import React from "react";
import { aboutPoints } from "../../content/landing";

/** Batang navy grafik; `height` berupa kelas Tailwind seperti "h-[52%]". */
const DarkBar: React.FC<{ height: string }> = ({ height }) => (
  <div className="flex flex-col items-center h-full justify-end">
    <div className={`w-full ${height} rounded-xl bg-gradient-to-b from-[#2F4E8C] to-[#16325B] shadow-sm transition-all duration-300 hover:opacity-90`} />
  </div>
);

/** Kartu grafik volume mingguan (ilustrasi). */
const VolumeWidget: React.FC = () => (
  <div className="relative rounded-[28px] bg-white border border-gray-100 shadow-[0_14px_45px_rgba(0,0,0,0.055)] p-8 overflow-hidden">
    <div className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 p-4 opacity-50">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className={`rounded-xl h-20 ${i % 3 === 0 ? "bg-[#F2F5FB]" : i % 2 === 0 ? "bg-[#F7F9FD]" : "bg-transparent"}`} />
      ))}
    </div>

    <div className="relative z-10">
      <h3 className="text-center text-[22px] sm:text-[24px] font-semibold text-[#0F172A] leading-[1.28] tracking-tight">
        Pantau Volume
        <br />
        Pembayaranmu
      </h3>
      <div className="mt-10 pt-6" aria-label="Contoh grafik volume mingguan" role="img">
        <div className="grid grid-cols-4 gap-3.5 items-end h-[210px] px-1">
          <DarkBar height="h-[52%]" />
          <div className="flex flex-col items-center h-full justify-end relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#8EC5FF] text-[#0F172A] text-[10.5px] font-semibold px-3 py-1 rounded-full shadow-[0_6px_16px_rgba(110,170,255,0.65)]">
              +24,8% minggu ini
            </div>
            <div
              className="w-full h-[82%] rounded-xl shadow-[0_10px_24px_rgba(110,170,255,0.45)] relative overflow-hidden"
              style={{ background: "repeating-linear-gradient(-45deg, #8EC5FF, #8EC5FF 7px, #7AB8FF 7px, #7AB8FF 14px)" }}
            />
          </div>
          <DarkBar height="h-[40%]" />
          <DarkBar height="h-[62%]" />
        </div>
        <div className="grid grid-cols-4 gap-3.5 px-1 mt-3 text-center">
          <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 1</span>
          <span className="text-[11.5px] text-[#0F172A] font-bold">Minggu 2</span>
          <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 3</span>
          <span className="text-[11.5px] text-[#6B7385] font-medium">Minggu 4</span>
        </div>
      </div>
    </div>
  </div>
);

export const AboutSection: React.FC = () => (
  <section id="about" className="bg-white py-20 lg:py-24">
    <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <VolumeWidget />
        </div>

        <div className="lg:col-span-7">
          <span className="text-[12px] font-medium text-[#6B7385] tracking-wide">Tentang Kami</span>
          <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] leading-[1.2] mt-2">
            Dibuat agar Setiap Tagihan Lunas Tanpa Ribet
          </h2>
          <p className="text-[#667085] text-[13.5px] leading-[1.65] mt-4 max-w-[580px]">
            Crave Pay lahir dari kasir Crave POS: kami butuh cara menerima QRIS dengan nominal pas tanpa mengecek mutasi satu per satu. Sekarang
            gateway yang sama bisa dipakai toko dan aplikasi lain.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mt-9">
            {aboutPoints.map((f) => (
              <div className="flex items-start gap-3.5" key={f.title}>
                <div className="w-7 h-7 rounded-lg bg-[#8EC5FF] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <f.icon className="w-4 h-4 text-[#16325B]" />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-[#0F172A]">{f.title}</h4>
                  <p className="text-[12.5px] text-[#667085] leading-[1.55] mt-1">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
