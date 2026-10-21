import React from "react";

/**
 * Avatar ilustrasi untuk pengguna (gaya sama dengan avatar di dashboard).
 * Tiap orang mendapat "subjek" acak yang dirakit dari warna latar, kulit,
 * rambut, kacamata, janggut, dan baju. Acaknya diturunkan dari `seed`
 * (ID / email), jadi orang yang sama selalu mendapat avatar yang sama.
 */

const BG = ["#FDE047", "#86EFAC", "#C7D2FE", "#FCA5A5", "#BAE6FD", "#FDE68A", "#DDD6FE", "#FECDD3", "#BFDBFE", "#99F6E4", "#FED7AA", "#E9D5FF"];
const SKIN = ["#FDBA74", "#FCD9B6", "#E8A87C", "#C68642", "#B45309", "#8D5524", "#F5C6A5"];
const HAIR = ["#1E293B", "#0F172A", "#451A03", "#7C2D12", "#78350F", "#A16207", "#312E81", "#9F1239", "#94A3B8"];
const SHIRT = ["#2D3FE7", "#16325B", "#22C55E", "#F43F5E", "#6366F1", "#0EA5E9", "#F59E0B", "#14B8A6", "#A855F7", "#1E293B"];
const HAT = ["#15803D", "#DC2626", "#2563EB", "#CA8A04", "#7C3AED"];

type HairStyle = "short" | "side" | "long" | "bun" | "beanie" | "buzz";
const HAIR_STYLES: HairStyle[] = ["short", "side", "long", "bun", "beanie", "buzz", "short", "long"];
type Eyes = "dots" | "glasses" | "shades";
const EYES: Eyes[] = ["dots", "dots", "glasses", "shades", "dots", "glasses"];

/** FNV-1a: angka stabil dari teks. */
function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickAll(seed: string) {
  let h = hash(seed || "crave");
  const pick = <T,>(arr: T[]): T => {
    const v = arr[h % arr.length]!;
    h = Math.imul(h ^ (h >>> 13), 2246822507) >>> 0; // aduk untuk pilihan berikutnya
    return v;
  };
  return {
    bg: pick(BG),
    skin: pick(SKIN),
    hair: pick(HAIR),
    shirt: pick(SHIRT),
    hat: pick(HAT),
    style: pick(HAIR_STYLES),
    eyes: pick(EYES),
    beard: pick([false, false, false, true]),
  };
}

export function UserAvatar({
  seed,
  size = 36,
  ring = false,
  className = "",
  title,
}: {
  seed: string;
  size?: number;
  /** Bingkai putih, untuk avatar yang ditumpuk. */
  ring?: boolean;
  className?: string;
  title?: string;
}) {
  const a = pickAll(seed);
  const longHair = a.style === "long" || a.style === "bun";
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={`rounded-full flex-shrink-0 ${ring ? "border-2 border-white" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="20" cy="20" r="20" fill={a.bg} />
      {longHair && <path d="M10 22C10 13 14 9 20 9C26 9 30 13 30 22L31 35H9L10 22Z" fill={a.hair} />}
      <path d="M8 40C10 33 14.5 30.5 20 30.5C25.5 30.5 30 33 32 40Z" fill={a.shirt} />
      <rect x="17.5" y="25" width="5" height="7" rx="2.5" fill={a.skin} />
      <circle cx="20" cy="19" r="7" fill={a.skin} />

      {/* rambut depan / topi */}
      {a.style === "short" && <path d="M12.8 17.5C12.8 12 16 9.5 20 9.5C24 9.5 27.2 12 27.2 17.5C25 14.8 15 14.8 12.8 17.5Z" fill={a.hair} />}
      {a.style === "side" && <path d="M12.8 18C12.5 11.5 16.5 9.2 20.5 9.4C24.5 9.6 27.5 12.5 27.2 17C24 13.5 18 15.5 12.8 18Z" fill={a.hair} />}
      {longHair && <path d="M12.5 17C14 11.5 26 11.5 27.5 17C24 14.5 16 14.5 12.5 17Z" fill={a.hair} />}
      {a.style === "bun" && <circle cx="20" cy="8.2" r="3.6" fill={a.hair} />}
      {a.style === "buzz" && <path d="M13.2 16.5C13.5 12.2 16.4 10.2 20 10.2C23.6 10.2 26.5 12.2 26.8 16.5C24.5 14.6 15.5 14.6 13.2 16.5Z" fill={a.hair} opacity="0.55" />}
      {a.style === "beanie" && (
        <>
          <path d="M12.3 16.5C12.3 11 15.8 8.4 20 8.4C24.2 8.4 27.7 11 27.7 16.5Z" fill={a.hat} />
          <rect x="11.6" y="15" width="16.8" height="2.8" rx="1.4" fill={a.hat} opacity="0.75" />
        </>
      )}

      {a.beard && <path d="M14.2 20.5C14.2 25 16.8 26.6 20 26.6C23.2 26.6 25.8 25 25.8 20.5C24.2 22.6 15.8 22.6 14.2 20.5Z" fill={a.hair} />}

      {/* mata */}
      {a.eyes === "dots" && (
        <>
          <circle cx="17.4" cy="19" r="1" fill="#0F172A" />
          <circle cx="22.6" cy="19" r="1" fill="#0F172A" />
        </>
      )}
      {a.eyes === "glasses" && (
        <>
          <rect x="14.3" y="17.3" width="4.6" height="3.2" rx="1" stroke="#1E293B" strokeWidth="1.1" fill="white" />
          <rect x="21.1" y="17.3" width="4.6" height="3.2" rx="1" stroke="#1E293B" strokeWidth="1.1" fill="white" />
          <line x1="18.9" y1="18.6" x2="21.1" y2="18.6" stroke="#1E293B" strokeWidth="1.1" />
          <circle cx="16.6" cy="18.9" r="0.7" fill="#0F172A" />
          <circle cx="23.4" cy="18.9" r="0.7" fill="#0F172A" />
        </>
      )}
      {a.eyes === "shades" && (
        <>
          <rect x="13.6" y="17" width="5.8" height="3.8" rx="1.3" fill="#1E293B" stroke="#F8FAFC" strokeWidth="0.7" />
          <rect x="20.6" y="17" width="5.8" height="3.8" rx="1.3" fill="#1E293B" stroke="#F8FAFC" strokeWidth="0.7" />
          <line x1="19.4" y1="18.3" x2="20.6" y2="18.3" stroke="#F8FAFC" strokeWidth="0.9" />
        </>
      )}

      {/* senyum (tertutup janggut bila ada) */}
      {!a.beard && <path d="M17.8 22.4Q20 24.1 22.2 22.4" stroke="#7C2D12" strokeWidth="1.1" strokeLinecap="round" fill="none" />}
      {a.beard && <path d="M18.2 23Q20 24.2 21.8 23" stroke="#F8FAFC" strokeWidth="1" strokeLinecap="round" fill="none" />}
    </svg>
  );
}

/** Tumpukan avatar (mis. anggota tim) dengan sisa jumlah di ujung. */
export function AvatarStack({ seeds, max = 4, size = 32, extra }: { seeds: string[]; max?: number; size?: number; extra?: React.ReactNode }) {
  return (
    <span className="flex items-center">
      {seeds.slice(0, max).map((s, i) => (
        <UserAvatar key={s} seed={s} size={size} ring className={i ? "-ml-2.5" : ""} />
      ))}
      {extra}
    </span>
  );
}
