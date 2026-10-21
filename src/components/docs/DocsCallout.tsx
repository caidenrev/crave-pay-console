import React from "react";
import { Info, AlertTriangle, AlertOctagon } from "lucide-react";

export type CalloutType = "info" | "peringatan" | "bahaya";

export interface DocsCalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const CALLOUT_STYLES = {
  info: {
    bg: "bg-[#F1F6FF] border-[#D9E8FF] text-[#16325B]",
    icon: Info,
    iconColor: "text-[#2D5AA0]",
    defaultTitle: "Informasi",
  },
  peringatan: {
    bg: "bg-[#FFFBF2] border-[#F3E2B8] text-[#7A5A12]",
    icon: AlertTriangle,
    iconColor: "text-[#D97706]",
    defaultTitle: "Peringatan",
  },
  bahaya: {
    bg: "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]",
    icon: AlertOctagon,
    iconColor: "text-[#DC2626]",
    defaultTitle: "Perhatian / Bahaya",
  },
} as const;

export const DocsCallout: React.FC<DocsCalloutProps> = ({
  type = "info",
  title,
  children,
  className = "",
}) => {
  const conf = CALLOUT_STYLES[type];
  const Icon = conf.icon;
  const headerTitle = title || conf.defaultTitle;

  return (
    <div
      role="alert"
      className={`my-6 rounded-2xl border p-4.5 sm:p-5 text-[13.5px] leading-relaxed shadow-sm ${conf.bg} ${className}`}
    >
      <div className="flex items-center gap-2.5 font-bold mb-1.5">
        <Icon className={`w-4.5 h-4.5 shrink-0 ${conf.iconColor}`} />
        <span className="text-[14px]">{headerTitle}</span>
      </div>
      <div className="pl-7 space-y-1.5 opacity-90">{children}</div>
    </div>
  );
};
