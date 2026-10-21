import React from "react";

export interface StepCardProps {
  step: number | string;
  title: React.ReactNode;
  description: React.ReactNode;
  tag?: string;
  className?: string;
  children?: React.ReactNode;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  title,
  description,
  tag,
  className = "",
  children,
}) => {
  const stepNum = typeof step === "number" ? String(step).padStart(2, "0") : step;

  return (
    <div
      className={`relative rounded-[26px] bg-white border border-[#E2E8F0] p-7 sm:p-8 shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-[34px] sm:text-[40px] font-black text-[#16325B] leading-none tracking-tight">
              {stepNum}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#2D3FE7]" />
          </div>
          {tag && (
            <span className="text-[11.5px] font-bold px-3 py-1 rounded-full bg-[#F1F5F9] text-[#475569]">
              {tag}
            </span>
          )}
        </div>

        <h3 className="text-[18.5px] sm:text-[20px] font-semibold text-[#0F172A] tracking-tight leading-snug">
          {title}
        </h3>

        <div className="text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.65] mt-3">
          {description}
        </div>
      </div>

      {children && <div className="mt-6 pt-5 border-t border-slate-100">{children}</div>}
    </div>
  );
};
