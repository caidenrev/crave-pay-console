import React from "react";

interface TileGridProps {
  variant: "light" | "dark";
  rows?: number;
  cols?: number;
}

const tileStyle = (variant: TileGridProps["variant"], r: number, c: number) => {
  const seed = (r * 17 + c * 31 + r * c * 7) % 19;
  if (variant === "light") {
    if (seed === 0 || seed === 5) return "bg-white/75";
    if (seed === 1 || seed === 8 || seed === 14) return "bg-white/55";
    if (seed === 2 || seed === 11) return "bg-[#E6ECF6]/65";
    if (seed === 3 || seed === 9) return "bg-white/35";
    if (seed === 6 || seed === 15) return "bg-[#E8EEF8]/50";
    return "bg-white/20";
  }
  if (seed === 0 || seed === 7) return "bg-white/[0.045]";
  if (seed === 2 || seed === 11) return "bg-white/[0.03]";
  if (seed === 4 || seed === 13) return "bg-black/[0.06]";
  if (seed === 6 || seed === 16) return "bg-white/[0.02]";
  return "bg-white/[0.01]";
};

/** Latar ubin membulat (mosaik) dengan pudar di tepi. */
export const TileGridBackground: React.FC<TileGridProps> = ({ variant, rows = 8, cols = 14 }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
    <div
      className="grid gap-[6px] w-[1500px] left-1/2 -translate-x-1/2 relative"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(100px, 1fr))` }}
    >
      {Array.from({ length: rows * cols }).map((_, idx) => (
        <div
          key={idx}
          className={`h-[102px] rounded-[18px] transition-colors duration-700 ${tileStyle(variant, Math.floor(idx / cols), idx % cols)}`}
        />
      ))}
    </div>
    {variant === "light" ? (
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 45%, transparent 35%, rgba(241,244,250,0.55) 80%, rgba(241,244,250,0.92) 100%)",
        }}
      />
    ) : (
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 40%, rgba(22,50,91,0.6) 90%, rgba(22,50,91,0.92) 100%)",
        }}
      />
    )}
  </div>
);
