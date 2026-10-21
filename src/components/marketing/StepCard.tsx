import React from "react";

export interface StepCardProps {
  step: number | string;
  title: React.ReactNode;
  description: React.ReactNode;
  tag?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Langkah bernomor: nomor besar di kiri (gaya nomor menu landing), isi di kanan. */
export const StepCard: React.FC<StepCardProps> = ({ step, title, description, tag, className = "", children }) => {
  const stepNum = typeof step === "number" ? String(step).padStart(2, "0") : step;
  return (
    <div className={`rounded-[22px] bg-white border border-gray-100 p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.035)] flex flex-col sm:flex-row gap-4 sm:gap-7 ${className}`}>
      <div className="flex items-start gap-1 shrink-0 sm:w-[68px]">
        <span className="text-[34px] font-black text-[#16325B] leading-none tracking-tight">{stepNum}</span>
        <span className="w-2 h-2 rounded-full bg-[#8EC5FF] mt-1" />
      </div>
      <div className="min-w-0 flex-1">
        {tag && <span className="text-[11.5px] font-medium text-[#8A93A6]">{tag}</span>}
        <h3 className="text-[17px] font-semibold text-[#0F172A] tracking-tight leading-snug mt-0.5">{title}</h3>
        <div className="text-[13px] text-[#667085] leading-[1.65] mt-2">{description}</div>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
};
