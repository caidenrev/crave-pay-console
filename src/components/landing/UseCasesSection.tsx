import React from "react";
import { useCasesRow1, useCasesRow2, type UseCase } from "../../content/landing";
import { TileGridBackground } from "./TileGridBackground";

/** Detik per kartu: menentukan kecepatan slider (≈37 px/dtk, sama untuk semua baris). */
const SECONDS_PER_CARD = 10;
/** Minimal kartu per putaran, supaya satu putaran lebih lebar dari layar lebar (1920px+). */
const MIN_CARDS_PER_LOOP = 8;

const UseCaseCard: React.FC<UseCase> = ({ quote, name, role, icon: Icon }) => (
  <div className="w-[300px] sm:w-[350px] shrink-0 bg-white rounded-[20px] p-6 border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between">
    <div>
      <span className="text-[28px] leading-none font-serif text-gray-300 select-none">❝</span>
      <p className="text-[14.5px] font-medium text-[#141A2A] leading-[1.5] mt-2">{quote}</p>
    </div>
    <div className="flex items-center gap-3 mt-6">
      <span className="w-10 h-10 rounded-full bg-[#E6ECF6] border border-gray-100 flex items-center justify-center text-[#16325B]">
        <Icon className="w-4.5 h-4.5" />
      </span>
      <div>
        <div className="text-[13px] font-semibold text-[#0F172A]">{name}</div>
        <div className="text-[11px] text-[#6B7385]">{role}</div>
      </div>
    </div>
  </div>
);

/**
 * Baris kartu yang berjalan terus (marquee). Isi satu putaran ditampilkan dua
 * kali dan digeser -50%, jadi sambungannya tidak terlihat. Berhenti saat
 * kursor di atasnya; tanpa animasi bila pengguna memilih "kurangi gerakan".
 */
const MarqueeRow: React.FC<{ items: UseCase[]; reverse?: boolean }> = ({ items, reverse = false }) => {
  const loop: UseCase[] = [];
  while (loop.length < MIN_CARDS_PER_LOOP) loop.push(...items);
  return (
    <div
      className="marquee overflow-hidden py-1"
      style={{
        maskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-duration": `${loop.length * SECONDS_PER_CARD}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-5 pr-5" aria-hidden={copy === 1 ? true : undefined}>
            {loop.map((item, i) => (
              <UseCaseCard key={`${item.name}-${i}`} {...item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const UseCasesSection: React.FC = () => (
  <section className="relative bg-[#F1F4FA] py-24 overflow-hidden">
    <TileGridBackground variant="light" rows={8} cols={14} />

    <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10 mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[12px] font-medium text-[#6B7385]">Contoh penggunaan</span>
          <h2 className="text-[32px] sm:text-[38px] font-semibold text-[#0F172A] leading-[1.18] tracking-[-0.025em] mt-1">
            Cocok untuk
            <br />
            Berbagai Jenis Usaha
          </h2>
        </div>
        <p className="text-[13px] text-[#667085] leading-[1.6] max-w-[360px]">
          Di mana pun ada tagihan dengan nominal jelas, Crave Pay bisa membuat QR-nya dan mengabari saat sudah dibayar.
        </p>
      </div>
    </div>

    <div className="relative z-10 space-y-5">
      <MarqueeRow items={useCasesRow1} />
      <MarqueeRow items={useCasesRow2} reverse />
    </div>
  </section>
);
