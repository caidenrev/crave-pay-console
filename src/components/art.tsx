/**
 * Komponen gambar dari desain dashboard (logo, avatar, ilustrasi, donut).
 * Bentuknya dipertahankan apa adanya; donut kini menerima data dari props.
 */
import React from "react";
import type { AvatarType } from "../lib/data";

/*
 * Simbol Crave Pay "Pindai": huruf C dari pola sudut kode QR.
 * Master geometri ada di design/logo/kit/master. Tiga potongan:
 * - SMALL untuk ≤ 32 px (garis lebih tebal, celah lebih lebar)
 * - REVERSED untuk warna putih di latar gelap (sedikit ditipiskan)
 * - MASTER untuk ukuran lainnya
 */
const LOGO_MASTER =
  "M224 92V88A56 56 0 0 0 168 32H88A56 56 0 0 0 32 88V168A56 56 0 0 0 88 224H168A56 56 0 0 0 224 168V164H180V160A20 20 0 0 1 160 180H96A20 20 0 0 1 76 160V96A20 20 0 0 1 96 76H160A20 20 0 0 1 180 96V92ZM114 104H142A10 10 0 0 1 152 114V142A10 10 0 0 1 142 152H114A10 10 0 0 1 104 142V114A10 10 0 0 1 114 104Z";
const LOGO_REVERSED =
  "M224 90V88A56 56 0 0 0 168 32H88A56 56 0 0 0 32 88V168A56 56 0 0 0 88 224H168A56 56 0 0 0 224 168V166H182V161A21 21 0 0 1 161 182H95A21 21 0 0 1 74 161V95A21 21 0 0 1 95 74H161A21 21 0 0 1 182 95V90ZM114.5 105H141.5A9.5 9.5 0 0 1 151 114.5V141.5A9.5 9.5 0 0 1 141.5 151H114.5A9.5 9.5 0 0 1 105 141.5V114.5A9.5 9.5 0 0 1 114.5 105Z";
const LOGO_SMALL =
  "M236 96V70A50 50 0 0 0 186 20H70A50 50 0 0 0 20 70V186A50 50 0 0 0 70 236H186A50 50 0 0 0 236 186V160H176V162A14 14 0 0 1 162 176H94A14 14 0 0 1 80 162V94A14 14 0 0 1 94 80H162A14 14 0 0 1 176 94V96ZM114 108H142A6 6 0 0 1 148 114V142A6 6 0 0 1 142 148H114A6 6 0 0 1 108 142V114A6 6 0 0 1 114 108Z";

export const BrandLogoIcon: React.FC<{ color?: string; size?: number }> = ({ color = "#2D3FE7", size = 28 }) => {
  const small = size <= 32;
  const isWhite = /^#?f{3}(f{3})?$/i.test(color) || color.toLowerCase() === "white";
  const d = small ? LOGO_SMALL : isWhite ? LOGO_REVERSED : LOGO_MASTER;
  return (
    <svg width={size} height={size} viewBox={small ? "14 14 228 228" : "24 24 208 208"} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  );
};

export const OwnerAvatar: React.FC = () => (
  <svg viewBox="0 0 44 44" className="w-10 h-10 rounded-full flex-shrink-0" aria-hidden="true">
    <circle cx="22" cy="22" r="22" fill="#FDE047" />
    <path d="M10 26C10 15 15 10 22 10C29 10 34 15 34 26L36 38H8L10 26Z" fill="#7C2D12" />
    <path d="M9 42C11 35 16 33 22 33C28 33 33 35 35 42" fill="#2D3FE7" />
    <rect x="19" y="27" width="6" height="8" rx="3" fill="#FDBA74" />
    <circle cx="22" cy="21" r="8" fill="#FDBA74" />
    <rect x="14" y="18" width="7" height="4.5" rx="1.5" fill="#1E293B" stroke="#F8FAFC" strokeWidth="0.8" />
    <rect x="23" y="18" width="7" height="4.5" rx="1.5" fill="#1E293B" stroke="#F8FAFC" strokeWidth="0.8" />
    <line x1="21" y1="19.5" x2="23" y2="19.5" stroke="#F8FAFC" strokeWidth="1" />
    <path d="M19.5 25.5Q22 27.5 24.5 25.5" stroke="#7C2D12" strokeWidth="1.2" strokeLinecap="round" fill="none" />
  </svg>
);

export const TeamAvatar1: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 rounded-full border-2 border-white" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#86EFAC" />
    <path d="M8 34C10 28 14 26 18 26C22 26 26 28 28 34" fill="#1E293B" />
    <circle cx="18" cy="17" r="6.5" fill="#FDBA74" />
    <path d="M11.5 15C11.5 10.5 14.5 8 18 8C21.5 8 24.5 10.5 24.5 15Z" fill="#15803D" />
    <rect x="11" y="13.5" width="14" height="2.5" rx="1" fill="#166534" />
    <path d="M13 19.5C13 23 15.5 24.5 18 24.5C20.5 24.5 23 23 23 19.5" fill="#0F172A" />
    <circle cx="15.8" cy="16.8" r="1.8" stroke="#0F172A" strokeWidth="1.1" fill="white" />
    <circle cx="20.2" cy="16.8" r="1.8" stroke="#0F172A" strokeWidth="1.1" fill="white" />
  </svg>
);

export const TeamAvatar2: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 rounded-full border-2 border-white -ml-2.5" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#C7D2FE" />
    <path d="M8 34C10 28 14 26 18 26C22 26 26 28 28 34" fill="#4338CA" />
    <circle cx="18" cy="17" r="6.5" fill="#FDE68A" />
    <path d="M11 16C11 11 14 9 18 9C22 9 25 11 25 16C23 13 13 13 11 16Z" fill="#312E81" />
    <rect x="13.5" y="15.5" width="4" height="2.8" rx="1" stroke="#1E293B" strokeWidth="1" fill="none" />
    <rect x="18.5" y="15.5" width="4" height="2.8" rx="1" stroke="#1E293B" strokeWidth="1" fill="none" />
  </svg>
);

export const TeamAvatar3: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 rounded-full border-2 border-white -ml-2.5" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#FCA5A5" />
    <path d="M8 34C10 28 14 26 18 26C22 26 26 28 28 34" fill="#991B1B" />
    <circle cx="18" cy="13" r="7" fill="#1E293B" />
    <circle cx="18" cy="18" r="6" fill="#B45309" />
    <path d="M16 20.5Q18 22 20 20.5" stroke="#FFF" strokeWidth="1.2" strokeLinecap="round" fill="none" />
  </svg>
);

export const TeamAvatar4: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-8 h-8 rounded-full border-2 border-white -ml-2.5" aria-hidden="true">
    <circle cx="18" cy="18" r="18" fill="#BAE6FD" />
    <path d="M10 18C10 11 13.5 8 18 8C22.5 8 26 11 26 18L27 32H9L10 18Z" fill="#0F172A" />
    <path d="M8 34C10 29 14 27 18 27C22 27 26 29 28 34" fill="#F43F5E" />
    <circle cx="18" cy="17.5" r="6" fill="#FDBA74" />
    <path d="M16 20Q18 21.5 20 20" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

const ClientAvatarSophie: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full flex-shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#FDE68A" />
    <path d="M10 22C10 13 14 9 20 9C26 9 30 13 30 22L31 35H9L10 22Z" fill="#451A03" />
    <path d="M9 38C11 32 15 30 20 30C25 30 29 32 31 38" fill="#6366F1" />
    <circle cx="20" cy="19" r="6.8" fill="#FDBA74" />
    <path d="M12.5 17C14 12 26 12 27.5 17" fill="#451A03" />
    <circle cx="17.5" cy="18.5" r="1" fill="#1E293B" />
    <circle cx="22.5" cy="18.5" r="1" fill="#1E293B" />
    <path d="M18 21.5Q20 23 22 21.5" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

const ClientAvatarSam: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full flex-shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#BFDBFE" />
    <path d="M9 38C11 32 15 30 20 30C25 30 29 32 31 38" fill="#22C55E" />
    <circle cx="20" cy="19.5" r="6.8" fill="#D97706" />
    <path d="M13 16C13 11.5 16 9.5 20 9.5C24 9.5 27 11.5 27 16Z" fill="#1D4ED8" />
    <path d="M12 15.5H29" stroke="#1E40AF" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="17.5" cy="19" r="1" fill="#0F172A" />
    <circle cx="22.5" cy="19" r="1" fill="#0F172A" />
    <path d="M18 22Q20 23.5 22 22" stroke="#FFF" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

const ClientAvatarAlex: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full flex-shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#DDD6FE" />
    <path d="M9 38C11 32 15 30 20 30C25 30 29 32 31 38" fill="#16325B" />
    <circle cx="20" cy="19" r="6.8" fill="#FDBA74" />
    <path d="M12.5 17C12.5 11.5 15.8 9.2 20 9.2C24.2 9.2 27.5 11.5 27.5 17C25 14 15 14 12.5 17Z" fill="#1E293B" />
    <rect x="14.5" y="17.2" width="4.5" height="3" rx="1" stroke="#1E293B" strokeWidth="1.1" fill="white" />
    <rect x="21" y="17.2" width="4.5" height="3" rx="1" stroke="#1E293B" strokeWidth="1.1" fill="white" />
    <line x1="19" y1="18.5" x2="21" y2="18.5" stroke="#1E293B" strokeWidth="1.1" />
    <path d="M18 22.2Q20 23.6 22 22.2" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

const ClientAvatarMaya: React.FC = () => (
  <svg viewBox="0 0 40 40" className="w-9 h-9 rounded-full flex-shrink-0" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#FECDD3" />
    <path d="M10 21C10 12 14.5 8.5 20 8.5C25.5 8.5 30 12 30 21L31 35H9L10 21Z" fill="#0F172A" />
    <path d="M9 38C11 32 15 30 20 30C25 30 29 32 31 38" fill="#2D3FE7" />
    <circle cx="20" cy="19" r="6.5" fill="#FDBA74" />
    <circle cx="17.5" cy="18.5" r="1" fill="#0F172A" />
    <circle cx="22.5" cy="18.5" r="1" fill="#0F172A" />
    <path d="M18 21.5Q20 23 22 21.5" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" fill="none" />
  </svg>
);

export const renderAvatar = (type: AvatarType) => {
  switch (type) {
    case "sophie":
      return <ClientAvatarSophie />;
    case "sam":
      return <ClientAvatarSam />;
    case "alex":
      return <ClientAvatarAlex />;
    case "maya":
      return <ClientAvatarMaya />;
  }
};

/* --------------------------------------- donut --------------------------------------- */

const polarToCartesian = (cx: number, cy: number, radius: number, angleInDegrees: number) => {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: Number((cx + radius * Math.cos(angleInRadians)).toFixed(3)),
    y: Number((cy + radius * Math.sin(angleInRadians)).toFixed(3)),
  };
};

const createRoundedDonutSegment = (
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number,
  cornerRadiusOuterStart = 6,
  cornerRadiusOuterEnd = 6,
  cornerRadiusInnerEnd = 6,
  cornerRadiusInnerStart = 6,
): string => {
  const sweepAngle = endAngle - startAngle;
  const largeArc = sweepAngle > 180 ? 1 : 0;

  const dAngleOuterStart =
    cornerRadiusOuterStart > 0 ? (Math.asin(cornerRadiusOuterStart / (outerRadius - cornerRadiusOuterStart)) * 180) / Math.PI : 0;
  const dAngleOuterEnd =
    cornerRadiusOuterEnd > 0 ? (Math.asin(cornerRadiusOuterEnd / (outerRadius - cornerRadiusOuterEnd)) * 180) / Math.PI : 0;
  const dAngleInnerEnd =
    cornerRadiusInnerEnd > 0 ? (Math.asin(cornerRadiusInnerEnd / (innerRadius + cornerRadiusInnerEnd)) * 180) / Math.PI : 0;
  const dAngleInnerStart =
    cornerRadiusInnerStart > 0 ? (Math.asin(cornerRadiusInnerStart / (innerRadius + cornerRadiusInnerStart)) * 180) / Math.PI : 0;

  const rOuterStart =
    cornerRadiusOuterStart > 0 ? (outerRadius - cornerRadiusOuterStart) * Math.cos((dAngleOuterStart * Math.PI) / 180) : outerRadius;
  const rOuterEnd =
    cornerRadiusOuterEnd > 0 ? (outerRadius - cornerRadiusOuterEnd) * Math.cos((dAngleOuterEnd * Math.PI) / 180) : outerRadius;
  const rInnerEnd =
    cornerRadiusInnerEnd > 0 ? (innerRadius + cornerRadiusInnerEnd) * Math.cos((dAngleInnerEnd * Math.PI) / 180) : innerRadius;
  const rInnerStart =
    cornerRadiusInnerStart > 0 ? (innerRadius + cornerRadiusInnerStart) * Math.cos((dAngleInnerStart * Math.PI) / 180) : innerRadius;

  const pOuterStartRadial = polarToCartesian(cx, cy, rOuterStart, startAngle);
  const pOuterStartArc = polarToCartesian(cx, cy, outerRadius, startAngle + dAngleOuterStart);
  const pOuterEndArc = polarToCartesian(cx, cy, outerRadius, endAngle - dAngleOuterEnd);
  const pOuterEndRadial = polarToCartesian(cx, cy, rOuterEnd, endAngle);
  const pInnerEndRadial = polarToCartesian(cx, cy, rInnerEnd, endAngle);
  const pInnerEndArc = polarToCartesian(cx, cy, innerRadius, endAngle - dAngleInnerEnd);
  const pInnerStartArc = polarToCartesian(cx, cy, innerRadius, startAngle + dAngleInnerStart);
  const pInnerStartRadial = polarToCartesian(cx, cy, rInnerStart, startAngle);

  const commands: string[] = [];
  commands.push(`M ${pOuterStartRadial.x} ${pOuterStartRadial.y}`);
  if (cornerRadiusOuterStart > 0)
    commands.push(`A ${cornerRadiusOuterStart} ${cornerRadiusOuterStart} 0 0 1 ${pOuterStartArc.x} ${pOuterStartArc.y}`);
  commands.push(`A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${pOuterEndArc.x} ${pOuterEndArc.y}`);
  if (cornerRadiusOuterEnd > 0)
    commands.push(`A ${cornerRadiusOuterEnd} ${cornerRadiusOuterEnd} 0 0 1 ${pOuterEndRadial.x} ${pOuterEndRadial.y}`);
  commands.push(`L ${pInnerEndRadial.x} ${pInnerEndRadial.y}`);
  if (cornerRadiusInnerEnd > 0)
    commands.push(`A ${cornerRadiusInnerEnd} ${cornerRadiusInnerEnd} 0 0 1 ${pInnerEndArc.x} ${pInnerEndArc.y}`);
  commands.push(`A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${pInnerStartArc.x} ${pInnerStartArc.y}`);
  if (cornerRadiusInnerStart > 0)
    commands.push(`A ${cornerRadiusInnerStart} ${cornerRadiusInnerStart} 0 0 1 ${pInnerStartRadial.x} ${pInnerStartRadial.y}`);
  commands.push("Z");
  return commands.join(" ");
};

export interface DonutSegment {
  /** bagian dari 1 (0.5 = 50%) */
  share: number;
  color: string;
  /** jari-jari luar; variasi kecil membuat tiap potongan terbaca terpisah */
  outer: number;
}

/**
 * Donut bersegmen dengan sudut membulat (bentuk sama seperti desain).
 * Mulai dari jam 6 searah jarum jam; sisa yang tidak terisi digambar bergaris.
 */
const SegmentedDonut: React.FC<{
  patternId: string;
  segments: DonutSegment[];
  centerValue: string;
  centerLabel: string;
}> = ({ patternId, segments, centerValue, centerLabel }) => {
  const cx = 110;
  const cy = 110;
  const gap = 4.5;
  const paths: { d: string; color: string }[] = [];
  let start = 180;
  for (const seg of segments) {
    if (seg.share <= 0) continue;
    const sweep = Math.min(359.3, seg.share * 360) - gap;
    if (sweep <= 0.5) continue;
    const r = sweep > 14 ? 6 : 0; // potongan sempit tanpa sudut bulat agar bentuknya tidak rusak
    paths.push({ d: createRoundedDonutSegment(cx, cy, 48, seg.outer, start, start + sweep, r, r, r, r), color: seg.color });
    start += sweep + gap;
  }
  const used = start - 180;
  const rest = 360 - used;
  const striped = rest > 6 ? createRoundedDonutSegment(cx, cy, 48, 84, start - gap / 2, 180 + 360 - gap / 2, 0, 0, 0, 0) : null;

  return (
    <div className="relative w-[195px] h-[195px] mx-auto flex items-center justify-center select-none">
      <svg viewBox="0 0 220 220" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#F4F7FB" />
            <line x1="0" y1="0" x2="0" y2="12" stroke="#E9EEF5" strokeWidth="6" />
          </pattern>
        </defs>
        {striped && <path d={striped} fill={`url(#${patternId})`} />}
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill={p.color} />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-[28px] font-extrabold text-[#0F172A] leading-none tracking-tight">{centerValue}</span>
        <span className="text-[10.5px] font-medium text-[#64748B] mt-1">{centerLabel}</span>
      </div>
    </div>
  );
};

/** Donut "Progress" pada desain → status tagihan. */
export const ProgressDonutChart: React.FC<{ segments: DonutSegment[]; centerValue: string; centerLabel: string }> = (p) => (
  <SegmentedDonut patternId="progressStripe" {...p} />
);

/** Donut "Retention" pada desain → pembagian volume per aplikasi. */
export const ClientRetentionDonutChart: React.FC<{ segments: DonutSegment[]; centerValue: string; centerLabel: string }> = (p) => (
  <SegmentedDonut patternId="clientRetentionStripe" {...p} />
);

/* ------------------------------------- ilustrasi ------------------------------------- */

export const PromoIllustration: React.FC = () => (
  <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[126px] mt-1 select-none" aria-hidden="true">
    <g transform="translate(8, 65)">
      <path d="M24 85 C22 60 12 40 2 22 C16 26 24 44 25 68" fill="#DCE2FF" />
      <path d="M24 85 C24 54 22 25 16 4 C28 18 30 45 26 75" fill="#DCE2FF" />
      <path d="M24 85 C28 65 38 48 46 38 C42 56 34 70 25 82" fill="#DCE2FF" />
      <path d="M24 85 L18 30 M24 85 L9 36 M24 85 L38 48" stroke="#16325B" strokeWidth="1.2" />
    </g>
    <g transform="translate(232, 2)">
      <rect x="0" y="0" width="52" height="58" rx="4" fill="#4F62F2" stroke="#7C8BFF" strokeWidth="1.5" />
      <rect x="7" y="7" width="38" height="44" rx="2" fill="#16325B" />
      <rect x="12" y="13" width="11" height="11" rx="1.5" fill="#2D3FE7" />
      <rect x="12" y="28" width="11" height="11" rx="1.5" fill="#A855F7" />
      <rect x="27" y="21" width="11" height="11" rx="1.5" fill="#22C55E" />
    </g>
    <g transform="translate(74, 84)">
      <rect x="14" y="27" width="4" height="39" fill="#DCE2FF" />
      <rect x="16" y="27" width="2" height="39" fill="#16325B" />
      <rect x="182" y="27" width="4" height="39" fill="#DCE2FF" />
      <rect x="182" y="27" width="2" height="39" fill="#16325B" />
      <line x1="18" y1="35" x2="182" y2="35" stroke="#16325B" strokeWidth="2.5" />
      <g transform="translate(38, 34)">
        <rect x="0" y="0" width="38" height="9" rx="2" fill="#DCE2FF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="6" y="0" width="5" height="9" fill="#16325B" />
        <rect x="-2" y="9" width="42" height="10" rx="2" fill="#FFFFFF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="28" y="9" width="5" height="10" fill="#16325B" />
        <rect x="1" y="19" width="40" height="11" rx="2" fill="#DCE2FF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="8" y="19" width="5" height="11" fill="#16325B" />
      </g>
      <rect x="0" y="22" width="206" height="5" rx="2" fill="#DCE2FF" />
      <g transform="translate(8, 2)">
        <rect x="2" y="0" width="36" height="9" rx="2" fill="#FFFFFF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="9" y="0" width="5" height="9" fill="#16325B" />
        <rect x="0" y="9" width="40" height="12" rx="2" fill="#DCE2FF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="27" y="9" width="5" height="12" fill="#16325B" />
      </g>
      <g transform="translate(60, -18)">
        <rect x="4" y="0" width="56" height="37" rx="3" fill="#FFFFFF" stroke="#16325B" strokeWidth="2" />
        <rect x="8" y="4" width="48" height="29" rx="1.5" fill="#22C55E" />
        <path d="M21 33 C22 26 26 24 32 24 C38 24 42 26 43 33 Z" fill="#FFFFFF" />
        <circle cx="32" cy="16" r="5.5" fill="#FDBA74" />
        <path d="M26.5 15 C26.5 10.5 29 9 32 9 C35 9 37.5 10.5 37.5 15 Z" fill="#1E293B" />
        <rect x="0" y="37" width="64" height="3.5" rx="1.5" fill="#16325B" />
      </g>
    </g>
    <g transform="translate(206, 48)">
      <rect x="8" y="19" width="18" height="24" rx="1.5" transform="rotate(-18 8 19)" fill="#FFFFFF" stroke="#16325B" strokeWidth="1" />
      <path d="M35 34 L18 40 L14 29" stroke="#FDBA74" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 26 C42 26 48 34 49 54 L31 54 C31 40 31 30 34 26 Z" fill="#22C55E" />
      <path d="M32 53 L14 58 L14 88 L22 88 L25 65 L48 64 L49 53 Z" fill="#1E293B" />
      <rect x="33" y="64" width="22" height="4" rx="1.5" fill="#DCE2FF" />
      <rect x="42" y="68" width="4" height="34" fill="#DCE2FF" />
      <circle cx="37" cy="15" r="7" fill="#FDBA74" />
      <path d="M32 10 C35 5 44 6 47 13 C50 20 53 26 60 28 C58 35 49 36 44 29 C41 25 39 18 32 10 Z" fill="#0F172A" />
      <path d="M40 32 L26 42 L17 34" stroke="#FDBA74" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const ClientOnboardingIllustration: React.FC = () => (
  <svg viewBox="0 0 320 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[126px] mt-1 select-none" aria-hidden="true">
    <g transform="translate(8, 65)">
      <path d="M24 85 C22 60 12 40 2 22 C16 26 24 44 25 68" fill="#DCE2FF" />
      <path d="M24 85 C24 54 22 25 16 4 C28 18 30 45 26 75" fill="#DCE2FF" />
      <path d="M24 85 C28 65 38 48 46 38 C42 56 34 70 25 82" fill="#DCE2FF" />
      <path d="M24 85 L18 30 M24 85 L9 36 M24 85 L38 48" stroke="#16325B" strokeWidth="1.2" />
    </g>
    <g transform="translate(226, 2)">
      <rect x="0" y="0" width="58" height="58" rx="5" fill="#4F62F2" stroke="#7C8BFF" strokeWidth="1.5" />
      <rect x="7" y="7" width="44" height="44" rx="3" fill="#16325B" />
      <circle cx="29" cy="21" r="7" fill="#22C55E" />
      <path d="M26 21L28.2 23.2L32.5 18.8" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="15" y="34" width="28" height="4" rx="2" fill="#DCE2FF" />
      <rect x="20" y="41" width="18" height="3.5" rx="1.75" fill="#7C8BFF" />
    </g>
    <g transform="translate(70, 84)">
      <rect x="14" y="27" width="4" height="39" fill="#DCE2FF" />
      <rect x="16" y="27" width="2" height="39" fill="#16325B" />
      <rect x="184" y="27" width="4" height="39" fill="#DCE2FF" />
      <rect x="184" y="27" width="2" height="39" fill="#16325B" />
      <line x1="18" y1="35" x2="184" y2="35" stroke="#16325B" strokeWidth="2.5" />
      <g transform="translate(36, 36)">
        <rect x="0" y="0" width="42" height="9" rx="2" fill="#DCE2FF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="-2" y="9" width="46" height="10" rx="2" fill="#FFFFFF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="2" y="19" width="40" height="9" rx="2" fill="#22C55E" stroke="#16325B" strokeWidth="1.2" />
      </g>
      <rect x="0" y="22" width="208" height="5" rx="2" fill="#DCE2FF" />
      <g transform="translate(54, -22)">
        <rect x="4" y="0" width="66" height="40" rx="4" fill="#FFFFFF" stroke="#16325B" strokeWidth="2" />
        <rect x="9" y="5" width="56" height="30" rx="2" fill="#16325B" />
        <rect x="13" y="9" width="20" height="22" rx="1.5" fill="#2D3FE7" />
        <circle cx="23" cy="16" r="4" fill="#FDE047" />
        <rect x="16" y="23" width="14" height="3" rx="1.5" fill="#FFFFFF" />
        <rect x="36" y="9" width="25" height="9" rx="1.5" fill="#22C55E" />
        <rect x="36" y="21" width="25" height="10" rx="1.5" fill="#DCE2FF" />
        <rect x="31" y="40" width="12" height="4" fill="#DCE2FF" stroke="#16325B" strokeWidth="1.2" />
        <rect x="22" y="43" width="30" height="3" rx="1.5" fill="#16325B" />
      </g>
    </g>
    <g transform="translate(204, 48)">
      <rect x="6" y="17" width="19" height="25" rx="2" transform="rotate(-14 6 17)" fill="#FFFFFF" stroke="#16325B" strokeWidth="1.2" />
      <path d="M35 34 L18 40 L14 29" stroke="#FDBA74" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 26 C42 26 48 34 49 54 L31 54 C31 40 31 30 34 26 Z" fill="#22C55E" />
      <path d="M32 53 L14 58 L14 88 L22 88 L25 65 L48 64 L49 53 Z" fill="#1E293B" />
      <rect x="33" y="64" width="22" height="4" rx="1.5" fill="#DCE2FF" />
      <rect x="42" y="68" width="4" height="34" fill="#DCE2FF" />
      <circle cx="37" cy="15" r="7" fill="#FDBA74" />
      <path d="M32 10 C35 5 44 6 47 13 C50 20 53 26 60 28 C58 35 49 36 44 29 C41 25 39 18 32 10 Z" fill="#0F172A" />
      <path d="M40 32 L26 42 L17 34" stroke="#FDBA74" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

/** Bintang dari kartu "Performance Evaluation" (dipakai ulang). */
export const StarIcon: React.FC = () => (
  <svg className="w-6 h-6 text-[#F59E0B] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.1 3.5a1 1 0 0 1 1.8 0l2.1 4.3a1 1 0 0 0 .75.55l4.7.68a1 1 0 0 1 .56 1.7l-3.4 3.3a1 1 0 0 0-.29.89l.8 4.68a1 1 0 0 1-1.45 1.05l-4.2-2.2a1 1 0 0 0-.93 0l-4.2 2.2a1 1 0 0 1-1.45-1.05l.8-4.68a1 1 0 0 0-.29-.89l-3.4-3.3a1 1 0 0 1 .56-1.7l4.7-.68a1 1 0 0 0 .75-.55l2.1-4.3Z" />
  </svg>
);
