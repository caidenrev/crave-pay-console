import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LandingNav } from "../landing/LandingNav";
import { LandingFooter } from "../landing/LandingFooter";
import { usePageMeta } from "../../hooks/usePageMeta";

export interface MarketingLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

/**
 * Layout bersama untuk halaman marketing dan dokumentasi Crave Pay.
 * Menyediakan navigasi atas (LandingNav), footer (LandingFooter),
 * pengaturan metadata halaman, dan penanganan scroll ke atas / #hash.
 */
export const MarketingLayout: React.FC<MarketingLayoutProps> = ({ children, title, description }) => {
  usePageMeta(title, description);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);

  return (
    <div
      className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#8EC5FF] selection:text-[#16325B] flex flex-col justify-between"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <LandingNav />
      <main className="flex-1 w-full">{children}</main>
      <LandingFooter />
    </div>
  );
};
