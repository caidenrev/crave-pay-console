import React from "react";
import { ArrowUpRight, CheckCircle2, ChevronRight, Info, Sparkles, type LucideIcon } from "lucide-react";
import { StarIcon } from "../art";
import { pct, rupiah } from "../../lib/data";
import { CardHeader } from "./ui";
import { promoBtn } from "./styles";

/* ------------------------------------ KPI ------------------------------------ */

/** Kartu angka: label + ikon, nilai besar, lalu baris keterangan (children). */
export function KpiCard({
  label,
  icon: Icon,
  value,
  gap = true,
  children,
}: {
  label: string;
  icon: LucideIcon;
  value: React.ReactNode;
  gap?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[24px] p-5 card-shadow flex flex-col justify-between min-h-[128px]">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#64748B]">{label}</span>
        <div className="w-8 h-8 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white">
          <Icon className="w-4 h-4 stroke-[2]" />
        </div>
      </div>
      <div className="text-[20px] font-extrabold text-[#0F172A] tracking-tight my-1">{value}</div>
      <div className={`flex items-center justify-between text-[12px]${gap ? " gap-2" : ""}`}>{children}</div>
    </div>
  );
}

/** Tautan teks biru kecil di baris keterangan KPI. */
export function KpiLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className="text-[#2D3FE7] font-bold cursor-pointer hover:underline">
      {children}
    </button>
  );
}

/* ------------------------------------ grafik ------------------------------------ */

export interface PillBar {
  id: number;
  week: string;
  month: string;
  amount: number;
  heightPercent: number;
}

/** Bar "pil" bergaris; bar terpilih menampilkan tooltip nominal. */
export function PillBars({ bars, selectedId, onSelect }: { bars: PillBar[]; selectedId: number; onSelect: (id: number) => void }) {
  return (
    <div className="grid gap-2 sm:gap-5 pt-7 pb-1 px-1 sm:px-3" style={{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }}>
      {bars.map((item) => {
        const isSelected = selectedId === item.id;
        return (
          <button
            type="button"
            key={item.id}
            onClick={() => onSelect(item.id)}
            className="flex flex-col items-center cursor-pointer group relative"
            aria-pressed={isSelected}
            aria-label={`${item.week}: ${rupiah(item.amount)}`}
          >
            {isSelected && (
              <div className="absolute -top-8 z-20 flex flex-col items-center animate-fade-in">
                <div className="bg-[#16325B] text-white text-[12px] font-bold px-3.5 py-2 rounded-[10px] whitespace-nowrap shadow-md">
                  {rupiah(item.amount)}
                </div>
                <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-[#16325B] -mt-[1px]" />
              </div>
            )}
            <div className="w-[54px] sm:w-[66px] h-[200px] rounded-full striped-pill-track flex items-end overflow-hidden relative">
              <div
                style={{ height: `${item.heightPercent}%` }}
                className={`w-full rounded-full transition-all duration-300 ${
                  isSelected ? "bg-[#2D3FE7] shadow-[0_6px_18px_rgba(45,63,231,0.28)]" : "bg-[#16325B] group-hover:bg-[#1E4278]"
                }`}
              />
            </div>
            <div className="text-center mt-3.5">
              <div className="text-[12.5px] font-semibold text-[#1E293B]">{item.week}</div>
              <div className="text-[12px] font-medium text-[#64748B] mt-0.5">{item.month}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/** Kartu putih berjudul yang membungkus PillBars. */
export function BarsCard({
  title,
  action,
  ...bars
}: {
  title: string;
  action?: { label: string; onClick: () => void };
  bars: PillBar[];
  selectedId: number;
  onSelect: (id: number) => void;
}) {
  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow">
      <CardHeader title={title} mb="mb-6" action={action} />
      <PillBars {...bars} />
    </div>
  );
}

export interface SharePart {
  label: string;
  value: number;
  color: string;
}

/** Tiga bar horizontal proporsional dengan persen dan legenda. */
export function ShareBars({ parts }: { parts: SharePart[] }) {
  return (
    <div className="grid gap-1.5 mb-5" style={{ gridTemplateColumns: parts.map((p) => `${Math.max(p.value, 0.18) * 100}fr`).join(" ") }}>
      {parts.map((p) => (
        <div className="flex flex-col min-w-0" key={p.label}>
          <span className="text-[12px] font-bold text-[#0F172A] mb-1.5">{pct(p.value)}</span>
          <div className="h-[22px] w-full rounded-[5px] mb-2" style={{ background: p.color }} />
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-[2px] inline-block flex-shrink-0" style={{ background: p.color }} />
            <span className="text-[11.5px] font-medium text-[#64748B] truncate">{p.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Kartu skor kolom kiri: angka utama berbintang, ShareBars, dan catatan. */
export function ScoreCard({
  title,
  action,
  value,
  caption,
  parts,
  note,
}: {
  title: string;
  action: { label: string; onClick: () => void };
  value: React.ReactNode;
  caption: string;
  parts: SharePart[];
  note: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[24px] p-5 card-shadow">
      <CardHeader title={title} mb="mb-4" small action={action} />

      <div className="flex items-center gap-2.5 mb-6">
        <StarIcon />
        <span className="text-[38px] font-extrabold text-[#0F172A] leading-none tracking-tight">{value}</span>
        <span className="text-[12.5px] font-medium text-[#64748B] ml-1">{caption}</span>
      </div>

      <ShareBars parts={parts} />

      <div className="flex items-start gap-2 pt-1 text-[#64748B]">
        <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 stroke-[2]" />
        <p className="text-[11.5px] leading-[1.45] font-medium">{note}</p>
      </div>
    </div>
  );
}

/** Kartu donut kolom kanan: judul, grafik, dan legenda (children). */
export function DonutCard({
  title,
  action,
  chart,
  children,
}: {
  title: string;
  action: { label: string; onClick: () => void };
  chart: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 card-shadow flex flex-col justify-between">
      <CardHeader title={title} mb="mb-2" action={action} />
      <div className="my-2">{chart}</div>
      <div className="flex items-center justify-between pt-3 px-1 gap-2">{children}</div>
    </div>
  );
}

/** Satu item legenda donut. `truncate` memotong label panjang (nama aplikasi). */
export function LegendItem({ color, label, value, truncate }: { color: string; label: string; value: string; truncate?: boolean }) {
  return (
    <div className={`flex items-center gap-2${truncate ? " min-w-0" : ""}`}>
      <span className="w-3 h-3 rounded-[3px] inline-block flex-shrink-0" style={{ background: color }} />
      <div className={truncate ? "min-w-0" : undefined}>
        <div className={`text-[11px] font-medium text-[#64748B] leading-none${truncate ? " truncate" : ""}`}>{label}</div>
        <div className="text-[13px] font-extrabold text-[#0F172A] mt-1">{value}</div>
      </div>
    </div>
  );
}

/* ------------------------------------ kartu biru ------------------------------------ */

export interface AssistantAction {
  icon: LucideIcon;
  label: React.ReactNode;
  /** Label dua baris memakai jarak atas lebih kecil. */
  multiline?: boolean;
  onClick: () => void;
}

/** Kartu asisten biru: sapaan, 4 tombol pintasan, pesan status, dan kolom cari. */
export function AssistantCard({
  firstName,
  corner,
  heading,
  actions,
  reply,
  search,
}: {
  firstName: string;
  corner: { title: string; onClick: () => void };
  heading: string;
  actions: AssistantAction[];
  reply: string | null;
  search: {
    id: string;
    value: string;
    onChange: (v: string) => void;
    placeholder: string;
    ariaLabel: string;
    submitTitle: string;
    onSubmit: (e: React.FormEvent) => void;
  };
}) {
  return (
    <div className="bg-[#2D3FE7] rounded-[24px] p-5 text-white card-shadow flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[13px] font-medium text-[#DCE2FF] flex items-center gap-1.5">
            Hai, {firstName} <span>👋</span>
          </span>
          <button
            title={corner.title}
            onClick={corner.onClick}
            className="w-6 h-6 rounded-[6px] border border-white/40 hover:border-white flex items-center justify-center text-white/90 transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
          </button>
        </div>

        <h3 className="text-[17.5px] font-bold text-white mb-4 tracking-tight">{heading}</h3>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {actions.map(({ icon: Icon, label, multiline, onClick }, i) => (
            <button
              key={i}
              onClick={onClick}
              className="bg-[#DCE2FF] hover:bg-[#E8ECFF] transition-colors rounded-[16px] p-3.5 text-left flex flex-col justify-between min-h-[100px] cursor-pointer group"
            >
              <div className="w-7 h-7 rounded-full bg-[#2D3FE7] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <Icon className="w-3.5 h-3.5 stroke-[2.2]" />
              </div>
              <span className={`text-[12.5px] font-semibold text-[#0F172A] leading-snug ${multiline ? "mt-2" : "mt-3"}`}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {reply && (
        <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-white/15 text-[11.5px] text-white flex items-center gap-1.5" role="status">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] flex-shrink-0" />
          <span className="truncate">{reply}</span>
        </div>
      )}

      <form onSubmit={search.onSubmit} className="bg-white rounded-[16px] px-4 py-3 flex items-center justify-between shadow-sm">
        <input
          id={search.id}
          type="text"
          value={search.value}
          onChange={(e) => search.onChange(e.target.value)}
          placeholder={search.placeholder}
          aria-label={search.ariaLabel}
          className="w-full bg-transparent text-[12.5px] font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none"
        />
        <button type="submit" title={search.submitTitle} className="text-[#2D3FE7] hover:scale-110 transition-transform ml-2 cursor-pointer flex-shrink-0">
          <Sparkles className="w-5 h-5 fill-[#2D3FE7]" />
        </button>
      </form>
    </div>
  );
}

/** Kartu promosi biru dengan tombol hijau dan ilustrasi di bawah. */
export function PromoCard({
  lines,
  cta,
  onClick,
  illustration,
}: {
  lines: [string, string];
  cta: string;
  onClick: () => void;
  illustration: React.ReactNode;
}) {
  return (
    <div className="bg-[#2D3FE7] rounded-[24px] pt-5 px-5 pb-0 text-white card-shadow overflow-hidden flex flex-col justify-between">
      <div>
        <h3 className="text-[16.5px] font-bold leading-[1.35] tracking-tight">
          {lines[0]}
          <br />
          {lines[1]}
        </h3>
        <button onClick={onClick} className={promoBtn}>
          <span>{cta}</span>
          <span className="w-4 h-4 rounded-full border border-[#0F172A] flex items-center justify-center">
            <ChevronRight className="w-3 h-3 stroke-[2.5]" />
          </span>
        </button>
      </div>
      <div className="-mx-3 -mb-1">{illustration}</div>
    </div>
  );
}
