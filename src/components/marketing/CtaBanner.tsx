import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { TileGridBackground } from "../landing/TileGridBackground";

export interface CtaBannerProps {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  primaryAction?: { label: string; to: string };
  secondaryAction?: { label: string; to: string };
  className?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  eyebrow = "Mulai Sekarang",
  title = "Siap Menghubungkan QRIS ke Aplikasimu?",
  description = "Minta akses untuk mendapatkan organisasi tokomu atau coba simulasi di mode test gratis tanpa potongan per transaksi.",
  primaryAction = { label: "Minta Akses", to: "/minta-akses" },
  secondaryAction = { label: "Lihat Dokumentasi", to: "/dokumentasi/mulai-cepat" },
  className = "",
}) => {
  return (
    <div className={`relative rounded-[32px] bg-[#16325B] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-xl ${className}`}>
      <TileGridBackground variant="dark" rows={6} cols={14} />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#8EC5FF] text-[12px] font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold text-white tracking-[-0.025em] leading-[1.18]">
          {title}
        </h2>

        <p className="mt-4 text-[14px] sm:text-[16px] text-blue-100/75 leading-[1.65] max-w-xl">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {primaryAction && (
            <Link
              to={primaryAction.to}
              className="inline-flex items-center gap-2 bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-semibold text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_8px_20px_rgba(110,170,255,0.45)] transition-all duration-200 active:translate-y-0.5"
            >
              <span>{primaryAction.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          {secondaryAction && (
            <Link
              to={secondaryAction.to}
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-[13.5px] px-6 py-3.5 rounded-full transition-all duration-200"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
