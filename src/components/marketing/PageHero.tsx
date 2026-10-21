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

/** Hero halaman marketing; tipografi & tombol sama dengan hero landing. */
export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle, actions = [], children }) => (
  <section className="relative bg-[#F1F4FA] -mt-[64px] pt-32 sm:pt-36 pb-16 lg:pb-20 overflow-hidden">
    <TileGridBackground variant="light" rows={9} cols={14} />

    <div className="relative z-10 max-w-[1220px] mx-auto px-6 sm:px-10">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        {eyebrow && <span className="block text-[12.5px] font-medium text-[#6B7385] mb-3">{eyebrow}</span>}

        <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-semibold text-[#0F172A] leading-[1.1] tracking-[-0.032em] max-w-[820px]">{title}</h1>

        <p className="mt-5 text-[14.5px] sm:text-[15.5px] text-[#667085] leading-[1.65] max-w-[560px]">{subtitle}</p>

        {actions.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {actions.map((act) =>
              act.primary ? (
                <Link
                  key={act.label}
                  to={act.to}
                  className="inline-block bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-medium text-[13.5px] px-7 py-3.5 rounded-full shadow-[0_14px_26px_-4px_rgba(110,170,255,0.8)] hover:shadow-[0_16px_30px_-3px_rgba(110,170,255,0.95)] transition-all duration-200 active:translate-y-0.5"
                >
                  {act.label}
                </Link>
              ) : (
                <Link
                  key={act.label}
                  to={act.to}
                  className="inline-block bg-white/90 hover:bg-white text-[#0F172A] border border-gray-200/80 font-medium text-[13.5px] px-6 py-3.5 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-200"
                >
                  {act.label}
                </Link>
              ),
            )}
          </div>
        )}
      </motion.div>

      {children && <div className="mt-12 lg:mt-14 relative z-10">{children}</div>}
    </div>
  </section>
);
