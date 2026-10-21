import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TileGridBackground } from "../landing/TileGridBackground";

export interface CtaBannerProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  primaryAction?: { label: string; to: string };
  secondaryAction?: { label: string; to: string };
  className?: string;
}

/** Banner ajakan penutup halaman (navy seperti footer & section Fitur landing). */
export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow = "Mulai sekarang",
  title = "Siap menghubungkan QRIS ke aplikasimu?",
  description = "Minta akses untuk mendapatkan organisasi sendiri, atau coba dulu alur bayarnya di mode test.",
  primaryAction = { label: "Minta Akses", to: "/minta-akses" },
  secondaryAction = { label: "Lihat Dokumentasi", to: "/dokumentasi/mulai-cepat" },
  className = "",
}) => (
  <div className={`relative rounded-[28px] bg-[#16325B] text-white px-6 py-12 sm:p-14 overflow-hidden ${className}`}>
    <TileGridBackground variant="dark" rows={6} cols={14} />

    <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
      {eyebrow && <span className="text-[12px] font-medium text-blue-200/70 tracking-wide">{eyebrow}</span>}
      <h2 className="text-[28px] sm:text-[36px] font-semibold text-white tracking-[-0.025em] leading-[1.2] mt-1.5">{title}</h2>
      <p className="mt-3 text-[13.5px] sm:text-[14px] text-blue-100/70 leading-[1.65] max-w-xl">{description}</p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {primaryAction && (
          <Link
            to={primaryAction.to}
            className="inline-flex items-center gap-2 bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-medium text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_6px_18px_rgba(110,170,255,0.4)] transition-all duration-200 active:translate-y-0.5"
          >
            {primaryAction.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
        {secondaryAction && (
          <Link
            to={secondaryAction.to}
            className="inline-flex items-center bg-white/10 hover:bg-white/15 text-white border border-white/15 font-medium text-[13.5px] px-6 py-3.5 rounded-full transition-all duration-200"
          >
            {secondaryAction.label}
          </Link>
        )}
      </div>
    </div>
  </div>
);

/** Pembungkus banner di akhir halaman (jarak seragam sebelum footer). */
export const CtaSection: React.FC<CtaBannerProps> = (props) => (
  <div className="bg-white py-16 lg:py-20">
    <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
      <CtaBanner {...props} />
    </div>
  </div>
);
