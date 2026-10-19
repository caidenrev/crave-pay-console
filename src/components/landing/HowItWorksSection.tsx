import React from "react";
import { ArrowUpRight, CheckCircle2, Mail, Wallet } from "lucide-react";

/** Ubin latar di dalam kartu langkah; `even` membalik pola terang/gelap. */
const StepTiles: React.FC<{ even?: boolean }> = ({ even = false }) => (
  <div className="pointer-events-none absolute inset-0 grid grid-cols-3 gap-2 p-3 opacity-60">
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} className={`rounded-xl h-20 ${(i % 2 === 0) === even ? "bg-white/80" : "bg-[#E7ECF6]/60"}`} />
    ))}
  </div>
);

/** Satu kolom langkah: kartu ilustrasi + judul + deskripsi. */
const StepCard: React.FC<{
  offset: string;
  justify: "justify-end" | "justify-center";
  even?: boolean;
  title: string;
  body: string;
  children: React.ReactNode;
}> = ({ offset, justify, even, title, body, children }) => (
  <div className={offset}>
    <div
      className={`rounded-[24px] bg-[#F5F7FC] border border-gray-100 p-6 h-[255px] relative overflow-hidden flex flex-col ${justify} shadow-[0_8px_30px_rgba(0,0,0,0.03)]`}
    >
      <StepTiles even={even} />
      {children}
    </div>
    <h3 className="text-[16.5px] font-semibold text-[#0F172A] mt-5">{title}</h3>
    <p className="text-[12.5px] text-[#667085] leading-[1.6] mt-1.5">{body}</p>
  </div>
);

const KeyRow: React.FC<{ label: string; badge: string; bar: string }> = ({ label, badge, bar }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <span className={`px-1.5 py-0.5 rounded ${badge} text-[8px] font-bold text-white`}>{label}</span>
      <div className={`h-2 ${bar} bg-gray-200 rounded-full`} />
    </div>
    <div className="h-2 w-6 bg-gray-100 rounded-full" />
  </div>
);

export const HowItWorksSection: React.FC = () => (
  <section id="how-it-works" className="bg-white py-24">
    <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
      <div className="text-center max-w-xl mx-auto">
        <span className="text-[12px] font-medium text-[#8A93A6]">Cara kerja</span>
        <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] mt-1">Mulai Terima QRIS dalam 3 Langkah</h2>
        <p className="text-[13px] text-[#667085] mt-2">Pengaturan singkat, lalu biarkan gateway yang mengecek pembayaran.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 items-start">
        <StepCard
          offset="md:mt-0"
          justify="justify-end"
          even
          title="Daftar & Hubungkan Toko"
          body="Buat akun, login OTP ke Shopee Partner sekali, lalu tempel QRIS statis tokomu."
        >
          <div className="relative z-10 bg-[#8EC5FF] text-[#0F172A] rounded-full py-3 px-5 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-center gap-2 font-semibold text-[12.5px] mx-auto w-full max-w-[240px] mb-3">
            <Mail className="w-4 h-4 text-[#16325B]" />
            <span>Daftar dengan email</span>
          </div>
          <div className="relative z-10 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="h-8 rounded-lg bg-[#F2F5FA] px-3 flex items-center text-[11px] text-gray-400">Lalu hubungkan toko lewat OTP</div>
            <div className="flex items-center justify-center gap-4 mt-3">
              <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#16325B]">WA</span>
              <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#16325B]">SMS</span>
              <span className="w-7 h-7 rounded-full bg-[#F2F5FA] flex items-center justify-center text-[10px] font-bold text-[#E3161D]">QR</span>
            </div>
          </div>
        </StepCard>

        <StepCard
          offset="md:mt-10"
          justify="justify-center"
          title="Buat API Key"
          body="Mulai dari mode test untuk mencoba alur bayar, lalu buat key live saat siap."
        >
          <div className="relative z-10 bg-white/90 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-between mx-2 mb-2 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-4 rounded bg-gray-200" />
              <div className="h-2 w-20 bg-gray-200 rounded-full" />
            </div>
            <div className="h-2 w-8 bg-gray-200 rounded-full" />
          </div>
          <div className="relative z-20 bg-[#8EC5FF] rounded-full py-3 px-5 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <span className="text-[12px] font-black text-[#16325B]">KEY</span>
              <div>
                <div className="text-[11px] font-semibold text-[#0F172A] font-mono">pgk_test_••••</div>
                <div className="text-[9.5px] text-[#16325B]/75">API key siap dipakai</div>
              </div>
            </div>
            <CheckCircle2 className="w-4 h-4 text-[#16325B]" />
          </div>
          <div className="relative z-10 bg-white/95 rounded-xl px-4 py-2.5 border border-gray-100 flex flex-col gap-2.5 mx-2 shadow-sm">
            <KeyRow label="LIVE" badge="bg-[#2D3FE7]" bar="w-20" />
            <KeyRow label="TEST" badge="bg-gray-400" bar="w-16" />
          </div>
        </StepCard>

        <StepCard
          offset="md:mt-20"
          justify="justify-center"
          even
          title="Tagih dari Aplikasimu"
          body="Buat tagihan, tampilkan QR, dan tandai pesanan lunas begitu statusnya berubah."
        >
          <div className="relative z-10 bg-white/90 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-center gap-2 mx-4 mb-2.5 shadow-sm text-[11px] text-gray-500">
            <Wallet className="w-3.5 h-3.5 text-gray-400" />
            <span>Tagihan: Rp150.000</span>
          </div>
          <div className="relative z-20 bg-[#8EC5FF] rounded-full py-3 px-6 shadow-[0_10px_24px_rgba(110,170,255,0.65)] flex items-center justify-center gap-2 mb-2.5 font-semibold text-[12.5px] text-[#0F172A]">
            <span>Tampilkan QR</span>
            <ArrowUpRight className="w-4 h-4 text-[#16325B]" />
          </div>
          <div className="relative z-10 bg-white/95 rounded-xl px-4 py-2.5 border border-gray-100 flex items-center justify-center gap-2 mx-4 mb-2 shadow-sm text-[11px] text-gray-500">
            <span>Status dicek otomatis</span>
          </div>
          <div className="relative z-10 bg-white/80 rounded-xl px-4 py-2 border border-gray-100 flex items-center justify-center gap-2 mx-6 shadow-sm text-[10.5px] text-gray-400">
            <span>Lunas dalam hitungan detik</span>
          </div>
        </StepCard>
      </div>
    </div>
  </section>
);
