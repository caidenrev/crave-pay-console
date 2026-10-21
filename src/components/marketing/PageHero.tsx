import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TileGridBackground } from "../landing/TileGridBackground";

export interface PageHeroAction {
  label: string;
  to: string;
  primary?: boolean;
}

export interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  actions?: PageHeroAction[];
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  actions = [],
  children,
}) => {
  return (
    <section className="relative bg-[#F1F4FA] -mt-[64px] pt-28 sm:pt-32 pb-16 lg:pb-20 overflow-hidden">
      <TileGridBackground variant="light" rows={9} cols={14} />

      <div className="relative z-10 max-w-[1220px] mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-[840px]"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E2ECFC] border border-[#8EC5FF]/40 text-[#16325B] text-[12px] font-bold tracking-wide uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D3FE7]" />
              {eyebrow}
            </div>
          )}

          <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-semibold text-[#0F172A] leading-[1.14] tracking-[-0.03em]">
            {title}
          </h1>

          <p className="mt-5 text-[15px] sm:text-[16.5px] text-[#475569] leading-[1.65] max-w-[680px]">
            {subtitle}
          </p>

          {actions.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {actions.map((act) =>
                act.primary ? (
                  <Link
                    key={act.label}
                    to={act.to}
                    className="inline-flex items-center justify-center bg-[#16325B] hover:bg-[#102340] text-white font-semibold text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_8px_20px_rgba(22,50,91,0.22)] hover:shadow-[0_10px_24px_rgba(22,50,91,0.32)] transition-all duration-200 active:translate-y-0.5"
                  >
                    {act.label}
                  </Link>
                ) : (
                  <Link
                    key={act.label}
                    to={act.to}
                    className="inline-flex items-center justify-center bg-white/80 hover:bg-white text-[#16325B] border border-[#16325B]/25 hover:border-[#16325B]/50 font-semibold text-[13.5px] px-6 py-3.5 rounded-full transition-all duration-200 shadow-sm"
                  >
                    {act.label}
                  </Link>
                )
              )}
            </div>
          )}
        </motion.div>

        {children && <div className="mt-12 lg:mt-14 relative z-10">{children}</div>}
      </div>
    </section>
  );
};
