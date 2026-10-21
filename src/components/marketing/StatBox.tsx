import React from "react";

export interface StatBoxProps {
  value: React.ReactNode;
  label: string;
  description?: string;
  className?: string;
}

/** Kotak angka; gaya sama dengan kotak statistik di hero landing. */
export const StatBox: React.FC<StatBoxProps> = ({ value, label, description, className = "" }) => (
  <div
    className={`py-6 px-5 rounded-[22px] bg-gradient-to-b from-white/95 to-[#F4F6FB]/90 backdrop-blur-md border-[1.5px] border-white shadow-[0_10px_28px_rgba(15,30,70,0.055),inset_0_2px_4px_rgba(255,255,255,1)] text-center flex flex-col items-center justify-center ${className}`}
  >
    <div className="text-[28px] sm:text-[33px] font-bold text-[#16325B] leading-none tracking-[-0.02em]">{value}</div>
    <div className="text-[12.5px] text-[#667085] mt-2">{label}</div>
    {description && <div className="text-[11.5px] text-[#8A93A6] mt-1 max-w-[240px]">{description}</div>}
  </div>
);
