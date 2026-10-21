import React from "react";
import type { LucideIcon } from "lucide-react";

export interface FeatureCardProps {
  icon?: LucideIcon;
  badge?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  className?: string;
  children?: React.ReactNode;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  badge,
  title,
  description,
  iconBg = "bg-[#EEF4FF]",
  iconColor = "text-[#2D3FE7]",
  className = "",
  children,
}) => {
  return (
    <div
      className={`rounded-[24px] bg-white border border-[#E2E8F0] p-7 shadow-[0_4px_20px_rgba(0,0,0,0.025)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] hover:border-[#CBD5E1] transition-all duration-300 flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          {Icon && (
            <div className={`w-11 h-11 rounded-2xl ${iconBg} ${iconColor} flex items-center justify-center shrink-0 shadow-sm`}>
              <Icon className="w-5 h-5 stroke-[2]" />
            </div>
          )}
          {badge && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E2ECFC] text-[#16325B] tracking-wide">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-[18px] font-semibold text-[#0F172A] leading-snug tracking-tight">
          {title}
        </h3>

        <div className="text-[13.5px] text-[#475569] leading-[1.6] mt-2.5">
          {description}
        </div>
      </div>

      {children && <div className="mt-6 pt-5 border-t border-slate-100">{children}</div>}
    </div>
  );
};
