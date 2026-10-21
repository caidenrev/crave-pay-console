import React from "react";
import type { LucideIcon } from "lucide-react";

export interface FeatureCardProps {
  icon?: LucideIcon;
  /** Label kecil di pojok kanan atas (teks abu-abu, bukan pil berwarna). */
  badge?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  /** light di section putih/muted, navy di section navy. */
  tone?: "light" | "navy";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Kartu fitur bergaya landing: satu gaya ikon untuk semua kartu
 * (kotak biru muda + ikon navy), tanpa warna-warni per kartu.
 */
export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, badge, title, description, tone = "light", className = "", children }) => {
  const navy = tone === "navy";
  return (
    <div
      className={`rounded-[22px] p-6 flex flex-col justify-between transition-all duration-300 ${
        navy
          ? "bg-[#22427A]/85 backdrop-blur-sm border border-white/10 shadow-xl"
          : "bg-white border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.035)] hover:shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
      } ${className}`}
    >
      <div>
        {(Icon || badge) && (
          <div className="flex items-start justify-between mb-5">
            {Icon && (
              <span className="w-9 h-9 rounded-xl bg-[#8EC5FF] text-[#16325B] flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="w-[18px] h-[18px]" />
              </span>
            )}
            {badge && <span className={`text-[11.5px] font-medium ${navy ? "text-blue-200/60" : "text-[#8A93A6]"}`}>{badge}</span>}
          </div>
        )}
        <h3 className={`text-[16.5px] font-semibold leading-snug tracking-tight ${navy ? "text-white" : "text-[#0F172A]"}`}>{title}</h3>
        <div className={`text-[13px] leading-[1.6] mt-2 ${navy ? "text-blue-100/65" : "text-[#667085]"}`}>{description}</div>
      </div>

      {children && <div className={`mt-5 pt-4 border-t ${navy ? "border-white/10" : "border-gray-100"}`}>{children}</div>}
    </div>
  );
};
