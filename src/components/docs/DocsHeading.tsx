import React, { useState } from "react";
import { Hash, Check } from "lucide-react";

export interface DocsHeadingProps {
  id: string;
  level?: 2 | 3;
  children: React.ReactNode;
  className?: string;
}

export const DocsHeading: React.FC<DocsHeadingProps> = ({
  id,
  level = 2,
  children,
  className = "",
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = new URL(window.location.href);
    url.hash = id;
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.history.replaceState(null, "", `#${id}`);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.hash = id;
    }
  };

  const isH2 = level === 2;

  const baseClasses = isH2
    ? "text-[22px] sm:text-[26px] font-bold text-[#0F172A] mt-10 mb-4 pb-2 border-b border-slate-100 flex items-center group scroll-mt-28"
    : "text-[18px] sm:text-[20px] font-semibold text-[#0F172A] mt-8 mb-3 flex items-center group scroll-mt-28";

  const Tag = isH2 ? "h2" : "h3";

  return (
    <Tag id={id} className={`${baseClasses} ${className}`}>
      <span className="flex-1">{children}</span>
      <a
        href={`#${id}`}
        onClick={handleCopyLink}
        title={copied ? "Tautan tersalin!" : "Salin tautan ke bagian ini"}
        aria-label={`Tautan langsung ke ${typeof children === "string" ? children : id}`}
        className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-[#2D3FE7] p-1.5 rounded transition-all ml-2"
      >
        {copied ? (
          <Check className="w-4 h-4 text-[#22C55E]" />
        ) : (
          <Hash className="w-4 h-4" />
        )}
      </a>
    </Tag>
  );
};
