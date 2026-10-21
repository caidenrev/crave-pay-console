import React from "react";
import { Link } from "react-router-dom";
import { BrandLogoIcon } from "../art";

/**
 * Logo Crave Pay: lingkaran berikon + nama. `light` untuk latar gelap,
 * `compact` untuk navbar yang sudah mengecil saat di-scroll.
 */
export const CraveLogo: React.FC<{ variant?: "dark" | "light"; compact?: boolean }> = ({ variant = "dark", compact = false }) => {
  const isDark = variant === "dark";
  return (
    <Link to="/" className={`inline-flex items-center group transition-all duration-500 ${compact ? "gap-2" : "gap-2.5"}`}>
      <span
        className={`rounded-full flex items-center justify-center shadow-sm transition-all duration-500 group-hover:scale-105 ${compact ? "w-7 h-7" : "w-8 h-8"} ${
          isDark ? "bg-[#16325B]" : "bg-white"
        }`}
      >
        <BrandLogoIcon color={isDark ? "#FFFFFF" : "#2D3FE7"} size={compact ? 16 : 18} />
      </span>
      <span
        className={`font-semibold tracking-[-0.02em] whitespace-nowrap transition-all duration-500 ${compact ? "text-[18px]" : "text-[22px]"} ${
          isDark ? "text-[#16325B]" : "text-white"
        }`}
      >
        Crave Pay
      </span>
    </Link>
  );
};
