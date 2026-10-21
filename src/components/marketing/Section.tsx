import React from "react";
import { TileGridBackground } from "../landing/TileGridBackground";

export interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "white" | "muted" | "navy";
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  eyebrow,
  title,
  description,
  variant = "white",
  align = "left",
  className = "",
  children,
}) => {
  const isNavy = variant === "navy";
  const isMuted = variant === "muted";

  const bgClasses = isNavy
    ? "bg-[#16325B] text-white"
    : isMuted
    ? "bg-[#F8FAFC] text-[#0F172A]"
    : "bg-white text-[#0F172A]";

  return (
    <section id={id} className={`relative py-20 lg:py-24 overflow-hidden ${bgClasses} ${className}`}>
      {isNavy && <TileGridBackground variant="dark" rows={10} cols={14} />}

      <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
        {(eyebrow || title || description) && (
          <div className={`mb-14 ${align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}>
            {eyebrow && (
              <span
                className={`text-[12px] font-bold tracking-wider uppercase inline-block mb-2 ${
                  isNavy ? "text-[#8EC5FF]" : "text-[#2D3FE7]"
                }`}
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                className={`text-[28px] sm:text-[34px] lg:text-[38px] font-semibold tracking-[-0.025em] leading-[1.2] ${
                  isNavy ? "text-white" : "text-[#0F172A]"
                }`}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                className={`text-[14px] sm:text-[15px] leading-[1.65] mt-3 ${
                  isNavy ? "text-blue-100/75" : "text-[#475569]"
                }`}
              >
                {description}
              </p>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};
