import React from "react";
import { BRAND_PRESETS, initials, isHexColor, type CheckoutTheme } from "../../lib/checkoutTheme";
import { inputClass, labelClass } from "../dashboard/styles";

/** Pilihan bersegmen (mis. Popup / Kartu). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div className="bg-[#F3F6FA] rounded-full p-1 flex items-center gap-1" role="radiogroup" aria-label={ariaLabel}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`flex-1 px-3 py-1.5 rounded-full text-[12px] transition-all cursor-pointer ${
              active ? "bg-[#2D3FE7] text-white font-semibold shadow-sm" : "text-[#334155] hover:text-[#0F172A] font-medium"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-3 py-2 cursor-pointer">
      <span className="text-[12.5px] font-medium text-[#334155]">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0 ${checked ? "bg-[#2D3FE7]" : "bg-[#CBD5E1]"}`}
      >
        <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-4" : ""}`} />
      </button>
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="py-4 border-b border-dashed border-[#E2E8F0] last:border-0">
      <h3 className="text-[13px] font-bold text-[#0F172A] mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

/** Panel pengaturan tema checkout satu merchant. */
export function ThemeEditor({ theme, onChange }: { theme: CheckoutTheme; onChange: (t: CheckoutTheme) => void }) {
  const set = <K extends keyof CheckoutTheme>(key: K, value: CheckoutTheme[K]) => onChange({ ...theme, [key]: value });

  return (
    <div>
      <Section title="Identitas">
        <div>
          <label htmlFor="ck-name" className={labelClass}>
            Nama yang tampil
          </label>
          <input
            id="ck-name"
            value={theme.displayName}
            maxLength={40}
            onChange={(e) => onChange({ ...theme, displayName: e.target.value, logoText: initials(e.target.value) })}
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-[90px_1fr] gap-3">
          <div>
            <label htmlFor="ck-initials" className={labelClass}>
              Inisial
            </label>
            <input
              id="ck-initials"
              value={theme.logoText}
              maxLength={3}
              onChange={(e) => set("logoText", e.target.value.toUpperCase())}
              className={`${inputClass} text-center font-bold`}
            />
          </div>
          <div>
            <label htmlFor="ck-logo" className={labelClass}>
              URL logo (opsional)
            </label>
            <input id="ck-logo" type="url" value={theme.logoUrl} placeholder="https://…/logo.png" onChange={(e) => set("logoUrl", e.target.value.trim())} className={inputClass} />
          </div>
        </div>
        <div>
          <label htmlFor="ck-headline" className={labelClass}>
            Teks ajakan
          </label>
          <input id="ck-headline" value={theme.headline} maxLength={50} onChange={(e) => set("headline", e.target.value)} className={inputClass} />
        </div>
      </Section>

      <Section title="Warna brand">
        <div className="flex flex-wrap gap-2">
          {BRAND_PRESETS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Warna ${c}`}
              aria-pressed={theme.brandColor.toUpperCase() === c}
              onClick={() => set("brandColor", c)}
              className={`w-8 h-8 rounded-full cursor-pointer transition-transform hover:scale-110 ${
                theme.brandColor.toUpperCase() === c ? "ring-2 ring-offset-2 ring-[#2D3FE7]" : ""
              }`}
              style={{ background: c }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label="Pilih warna bebas"
            value={isHexColor(theme.brandColor) ? theme.brandColor : "#2D3FE7"}
            onChange={(e) => set("brandColor", e.target.value.toUpperCase())}
            className="w-10 h-10 rounded-[10px] border border-[#E2E8F0] cursor-pointer bg-white p-0.5"
          />
          <input
            aria-label="Kode warna hex"
            value={theme.brandColor}
            maxLength={7}
            onChange={(e) => {
              const v = e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`;
              set("brandColor", v.toUpperCase());
            }}
            className={`${inputClass} font-mono ${isHexColor(theme.brandColor) ? "" : "ring-2 ring-[#EF4444]"}`}
          />
        </div>
      </Section>

      <Section title="Gaya">
        <div>
          <span className={labelClass}>Bentuk tampilan</span>
          <Segmented
            ariaLabel="Bentuk tampilan"
            value={theme.layout}
            onChange={(v) => set("layout", v)}
            options={[
              { value: "popup", label: "Popup" },
              { value: "card", label: "Halaman bayar" },
            ]}
          />
        </div>
        <div>
          <span className={labelClass}>Tema</span>
          <Segmented
            ariaLabel="Tema"
            value={theme.appearance}
            onChange={(v) => set("appearance", v)}
            options={[
              { value: "light", label: "Terang" },
              { value: "dark", label: "Gelap" },
            ]}
          />
        </div>
        <div>
          <span className={labelClass}>Sudut</span>
          <Segmented
            ariaLabel="Sudut"
            value={theme.corner}
            onChange={(v) => set("corner", v)}
            options={[
              { value: "sharp", label: "Tegas" },
              { value: "rounded", label: "Bulat" },
              { value: "pill", label: "Pil" },
            ]}
          />
        </div>
      </Section>

      <Section title="Elemen">
        <div className="-my-2">
          <Toggle label="Hitung mundur & sisa waktu" checked={theme.showTimer} onChange={(v) => set("showTimer", v)} />
          <Toggle label="Langkah pilih e-wallet (GoPay, OVO, DANA, ShopeePay)" checked={theme.showWallets} onChange={(v) => set("showWallets", v)} />
          <Toggle label="Nomor order" checked={theme.showOrderId} onChange={(v) => set("showOrderId", v)} />
          <Toggle label="Tombol batalkan" checked={theme.showCancel} onChange={(v) => set("showCancel", v)} />
        </div>
      </Section>
    </div>
  );
}
