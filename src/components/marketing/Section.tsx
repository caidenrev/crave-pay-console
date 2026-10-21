import React from "react";
import { TileGridBackground } from "../landing/TileGridBackground";

export interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** white & muted untuk isi biasa, navy seperti section Fitur di landing. */
  variant?: "white" | "muted" | "navy";
  align?: "left" | "center";
  className?: string;
  children: React.ReactNode;
}

/** Section halaman marketing dengan kepala (label kecil, judul, deskripsi) bergaya landing. */
export const Section: React.FC<SectionProps> = ({ id, eyebrow, title, description, variant = "white", align = "left", className = "", children }) => {
  const navy = variant === "navy";
  const bg = navy ? "bg-[#16325B] text-white" : variant === "muted" ? "bg-[#F5F7FC] text-[#0F172A]" : "bg-white text-[#0F172A]";

  return (
    <section id={id} className={`relative py-20 lg:py-24 overflow-hidden ${bg} ${className}`}>
      {navy && <TileGridBackground variant="dark" rows={10} cols={14} />}

      <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
        {(eyebrow || title || description) && (
          <div className={`mb-12 ${align === "center" ? "text-center max-w-xl mx-auto" : "max-w-[620px]"}`}>
            {eyebrow && <span className={`text-[12px] font-medium tracking-wide ${navy ? "text-blue-200/70" : "text-[#8A93A6]"}`}>{eyebrow}</span>}
            {title && (
              <h2 className={`text-[30px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.2] mt-1.5 ${navy ? "text-white" : "text-[#0F172A]"}`}>{title}</h2>
            )}
            {description && <p className={`text-[13.5px] leading-[1.65] mt-3 ${navy ? "text-blue-100/70" : "text-[#667085]"}`}>{description}</p>}
          </div>
        )}

        {children}
      </div>
    </section>
  );
};
