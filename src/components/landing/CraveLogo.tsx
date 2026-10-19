import React from "react";
import { BrandLogoIcon } from "../art";

/** Logo Crave Pay: lingkaran berikon + nama. `light` untuk latar gelap. */
export const CraveLogo: React.FC<{ variant?: "dark" | "light" }> = ({ variant = "dark" }) => {
  const isDark = variant === "dark";
  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group">
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-105 ${
          isDark ? "bg-[#16325B]" : "bg-white"
        }`}
      >
        <BrandLogoIcon color={isDark ? "#FFFFFF" : "#2D3FE7"} size={18} />
      </span>
      <span className={`text-[22px] font-semibold tracking-[-0.02em] ${isDark ? "text-[#16325B]" : "text-white"}`}>Crave Pay</span>
    </a>
  );
};
