import { useEffect } from "react";
import { AboutSection } from "../components/landing/AboutSection";
import { FaqSection } from "../components/landing/FaqSection";
import { FeaturesSection } from "../components/landing/FeaturesSection";
import { HeroSection } from "../components/landing/HeroSection";
import { HowItWorksSection } from "../components/landing/HowItWorksSection";
import { LandingFooter } from "../components/landing/LandingFooter";
import { PaymentMethodsSection } from "../components/landing/PaymentMethodsSection";
import { UseCasesSection } from "../components/landing/UseCasesSection";
import { startSmoothScroll } from "../lib/smoothScroll";

/*
 * Landing page Crave Pay — desain mengikuti referensi (versi hijau), warnanya diganti biru:
 *   hijau tua #1E4337 → navy #16325B · lime #C8F558 → biru muda #8EC5FF
 * Teks & data ada di src/content/landing.ts, tiap section di src/components/landing/.
 */

const landingStyles = `
        .iso-card-stack { perspective: 1400px; transform-style: preserve-3d; }
        .iso-card {
          transform: rotateX(49deg) rotateZ(-36deg) skewX(4deg);
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform;
        }
        @media (max-width: 768px) {
          .iso-card { transform: scale(0.76) rotateX(49deg) rotateZ(-36deg) skewX(4deg); }
        }
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `;

export default function Landing() {
  useEffect(() => startSmoothScroll(), []); // smooth scroll seperti landing Crave
  return (
    <div
      className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#8EC5FF] selection:text-[#16325B]"
      style={{ fontFamily: '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif' }}
    >
      <style>{landingStyles}</style>
      <HeroSection />
      <PaymentMethodsSection />
      <AboutSection />
      <FeaturesSection />
      <HowItWorksSection />
      <UseCasesSection />
      <FaqSection />
      <LandingFooter />
    </div>
  );
}
