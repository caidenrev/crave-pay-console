import React from "react";

/** Ikon gelombang nirsentuh pada kartu 3D. */
const ContactlessIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-[#16325B]" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
    <path d="M8.5 14.5A4 4 0 0 1 8.5 9.5" />
    <path d="M11.5 16.5A7 7 0 0 1 11.5 7.5" />
    <path d="M14.5 18.5A10 10 0 0 1 14.5 5.5" />
    <path d="M17.5 20.5A13 13 0 0 1 17.5 3.5" />
  </svg>
);

/** Isi satu kartu QRIS (teks gelap untuk kartu kaca, putih untuk kartu berwarna). */
const IsoCardContent: React.FC<{ tone: "light" | "dark"; store: string; amount: string }> = ({ tone, store, amount }) => {
  const dark = tone === "dark";
  return (
    <div className={`relative z-10 w-full h-full p-7 flex flex-col justify-between ${dark ? "text-[#1A2D5C]" : "text-white"}`}>
      <div className="flex items-start justify-between">
        <div className="rotate-90 opacity-90">
          <ContactlessIcon className={`w-6 h-6 ${dark ? "text-[#1A2D5C]" : "text-white"}`} />
        </div>
        <span className={`text-[24px] font-black italic tracking-wider ${dark ? "text-[#16325B]" : "text-white/90"}`}>QRIS</span>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className={`text-[11.5px] tracking-[0.14em] uppercase font-medium ${dark ? "text-[#1A2D5C]/85" : "text-white/90"}`}>{store}</div>
          <div className={`text-[21px] font-semibold tracking-[0.06em] mt-1 ${dark ? "text-[#0F1F45]" : "text-white"}`}>{amount}</div>
        </div>
        <div className="text-right">
          <div className={`text-[10.5px] font-medium ${dark ? "text-[#1A2D5C]/80" : "text-white/85"}`}>Berlaku</div>
          <div className={`text-[19px] font-bold leading-tight mt-0.5 ${dark ? "text-[#0F1F45]" : "text-white"}`}>10:00</div>
        </div>
      </div>
    </div>
  );
};

/** Tumpukan 3 kartu QRIS miring 3D di hero. */
export const IsoCardStack: React.FC = () => (
  <div className="iso-card-stack relative w-[390px] h-[250px] select-none" aria-hidden="true">
    <div
      className="iso-card absolute w-[385px] h-[242px] rounded-[28px] pointer-events-none"
      style={{
        top: "158px",
        left: "-22px",
        background: "radial-gradient(ellipse at center, rgba(18,36,82,0.42) 0%, rgba(18,36,82,0.18) 55%, transparent 78%)",
        filter: "blur(18px)",
      }}
    />

    {/* Kartu bawah: biru muda dengan lengkung navy */}
    <div
      className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden shadow-[0_22px_40px_rgba(16,32,80,0.28)] border border-[#9CCBFF]/60"
      style={{ top: "132px", left: "-14px", background: "linear-gradient(135deg, #9CCBFF 0%, #7FB2FF 65%, #6A9EFF 100%)" }}
    >
      <div className="absolute -right-12 -top-10 w-[230px] h-[230px] rounded-full bg-[#4C6FE0]/55" />
      <div className="absolute -right-16 -bottom-16 w-[235px] h-[235px] rounded-full bg-[#1E3A75]" />
      <IsoCardContent tone="light" store="Booking Lapangan" amount="Rp 250.000" />
    </div>

    {/* Kartu tengah: navy dengan lengkung biru muda */}
    <div
      className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden shadow-[0_20px_38px_rgba(12,26,64,0.32)] border border-white/15"
      style={{ top: "66px", left: "-7px", background: "linear-gradient(135deg, #2F4E8C 0%, #233F78 60%, #1A3163 100%)" }}
    >
      <div className="absolute -right-10 -top-10 w-[225px] h-[225px] rounded-full bg-[#6F8CF5]/60" />
      <div className="absolute -right-16 -bottom-16 w-[235px] h-[235px] rounded-full bg-[#8FB5FF]" />
      <IsoCardContent tone="light" store="Crave POS · Kasir 1" amount="Rp 27.500" />
    </div>

    {/* Kartu atas: kaca putih */}
    <div
      className="iso-card absolute w-[385px] h-[242px] rounded-[26px] overflow-hidden backdrop-blur-md border-[1.5px] border-white/90 shadow-[0_24px_48px_rgba(14,30,72,0.22),inset_0_1px_2px_rgba(255,255,255,0.95)]"
      style={{
        top: "0px",
        left: "0px",
        background: "linear-gradient(135deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.62) 50%, rgba(255,255,255,0.78) 100%)",
      }}
    >
      <div className="pointer-events-none absolute -bottom-10 left-8 w-[265px] h-[195px] rounded-[28px] bg-[#2A4A8A]/55 blur-[14px]" />
      <div className="pointer-events-none absolute -bottom-16 right-8 w-[140px] h-[140px] rounded-full bg-[#8EC5FF]/65 blur-[16px]" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0.45) 100%)" }}
      />
      <IsoCardContent tone="dark" store="Kopi Senja Dago" amount="Rp 150.000" />
    </div>
  </div>
);
