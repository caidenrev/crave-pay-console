import React from "react";

/** Ilustrasi SVG kartu fitur. Gradien #blueShield didefinisikan di ShieldIllustration dan dipakai ulang yang lain. */
const svgClass = "w-28 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]";

export const ShieldIllustration: React.FC = () => (
  <svg className={svgClass} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="blueShield" x1="20" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#BFE0FF" />
        <stop offset="55%" stopColor="#82B6FF" />
        <stop offset="100%" stopColor="#4B7FE8" />
      </linearGradient>
    </defs>
    <path d="M60 14L22 29V57C22 82.5 38.2 104.6 60 112C81.8 104.6 98 82.5 98 57V29L60 14Z" fill="url(#blueShield)" />
    <path d="M60 21L29 33.5V56.5C29 77.8 42.2 96.4 60 103C77.8 96.4 91 77.8 91 56.5V33.5L60 21Z" stroke="#DDEBFF" strokeOpacity="0.5" strokeWidth="2" />
    <rect x="45" y="56" width="30" height="24" rx="5" fill="#1B3470" />
    <path d="M51 56V48C51 43 55 39 60 39C65 39 69 43 69 48V56" stroke="#1B3470" strokeWidth="5" strokeLinecap="round" />
    <circle cx="60" cy="66" r="3" fill="#8EC5FF" />
    <path d="M60 68V73" stroke="#8EC5FF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const QrIllustration: React.FC = () => (
  <svg className={svgClass} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <path d="M22 38V26C22 23.8 23.8 22 26 22H38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
    <path d="M82 22H94C96.2 22 98 23.8 98 26V38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
    <path d="M22 82V94C22 96.2 23.8 98 26 98H38" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
    <path d="M98 82V94C98 96.2 96.2 98 94 98H82" stroke="#8EC5FF" strokeWidth="5" strokeLinecap="round" />
    <rect x="33" y="33" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
    <rect x="40" y="40" width="6" height="6" rx="1.5" fill="#8EC5FF" />
    <rect x="67" y="33" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
    <rect x="74" y="40" width="6" height="6" rx="1.5" fill="#8EC5FF" />
    <rect x="33" y="67" width="20" height="20" rx="4" stroke="#8DBBFF" strokeWidth="4.5" />
    <rect x="40" y="74" width="6" height="6" rx="1.5" fill="#8EC5FF" />
    <rect x="66" y="67" width="8" height="8" rx="2" fill="#6FA6FF" />
    <rect x="79" y="67" width="8" height="8" rx="2" fill="#8EC5FF" />
    <rect x="66" y="79" width="21" height="8" rx="2" fill="#8DBBFF" />
    <rect x="18" y="57" width="84" height="6" rx="3" fill="#C2DEFF" />
  </svg>
);

export const CoinsIllustration: React.FC = () => (
  <svg className={svgClass} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <circle cx="44" cy="44" r="24" fill="url(#blueShield)" />
    <circle cx="44" cy="44" r="19" stroke="#1B3470" strokeOpacity="0.25" strokeWidth="2" />
    <text x="44" y="51" textAnchor="middle" fill="#16325B" fontSize="18" fontWeight="800">Rp</text>
    <circle cx="77" cy="77" r="24" fill="url(#blueShield)" />
    <circle cx="77" cy="77" r="19" stroke="#1B3470" strokeOpacity="0.25" strokeWidth="2" />
    <text x="77" y="84" textAnchor="middle" fill="#16325B" fontSize="18" fontWeight="800">Rp</text>
    <path d="M72 30H86V44" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M85 31L69 47" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M48 90H34V76" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M35 89L51 73" stroke="#8EC5FF" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

export const ChartIllustration: React.FC = () => (
  <svg className={svgClass} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <path d="M22 24V96H98" stroke="#82B6FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="34" y="64" width="13" height="24" rx="3" fill="url(#blueShield)" />
    <rect x="55" y="50" width="13" height="38" rx="3" fill="url(#blueShield)" />
    <rect x="76" y="38" width="13" height="50" rx="3" fill="url(#blueShield)" />
    <path d="M38 48L59 35L82 24" stroke="#C2DEFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="38" cy="48" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
    <circle cx="59" cy="35" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
    <circle cx="82" cy="24" r="5" fill="#C2DEFF" stroke="#16325B" strokeWidth="2" />
  </svg>
);

export const NetworkIllustration: React.FC = () => (
  <svg className="w-32 h-28 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]" viewBox="0 0 130 120" fill="none" aria-hidden="true">
    <path d="M65 42V22" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M44 50L26 36" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M86 50L104 36" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M44 74L26 88" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M86 74L104 88" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M65 78V98" stroke="#82B6FF" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="65" cy="18" r="6" fill="#8EC5FF" />
    <circle cx="22" cy="33" r="6" fill="#8EC5FF" />
    <circle cx="108" cy="33" r="6" fill="#8EC5FF" />
    <circle cx="22" cy="91" r="6" fill="#8EC5FF" />
    <circle cx="108" cy="91" r="6" fill="#8EC5FF" />
    <circle cx="65" cy="102" r="6" fill="#8EC5FF" />
    <path
      d="M46 74H83C90.2 74 96 68.4 96 61.5C96 55.2 91.1 50 84.8 49.2C82.4 41.6 75.2 36 66.5 36C56.2 36 47.8 43.9 47.1 54C40.9 55.1 36 60.4 36 66.8C36 70.8 40.5 74 46 74Z"
      fill="url(#blueShield)"
    />
  </svg>
);
