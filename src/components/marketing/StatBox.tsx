import React from "react";

export interface StatBoxProps {
  value: React.ReactNode;
  label: string;
  description?: string;
  className?: string;
}

export const StatBox: React.FC<StatBoxProps> = ({
  value,
  label,
  description,
  className = "",
}) => {
  return (
    <div
      className={`py-6 px-6 rounded-[22px] bg-white border border-[#E2E8F0] shadow-[0_4px_20px_rgba(0,0,0,0.025)] text-center flex flex-col items-center justify-center transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <div className="text-[30px] sm:text-[36px] font-bold text-[#16325B] leading-none tracking-[-0.02em]">
        {value}
      </div>
      <div className="text-[13px] font-semibold text-[#0F172A] mt-2.5">{label}</div>
      {description && <div className="text-[11.5px] text-[#64748B] mt-1">{description}</div>}
    </div>
  );
};
