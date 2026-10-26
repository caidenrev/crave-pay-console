import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { Download, Share2 } from "lucide-react";
import { BrandLogoIcon } from "../art";
import { QrisLogoWhite } from "../brands";

/*
 * Popup checkout Crave Pay (Snap) yang "dipecah" jadi 3 lapisan 3D:
 *   1. bawah  – lembar checkout: toko, total, timer, tombol
 *   2. tengah – panel QRIS berwarna brand
 *   3. atas   – kode QR yang melayang
 * Satu wadah diputar 3D (TILT) sehingga kartu berdiri miring, tiap lapisan
 * diangkat dengan translateZ.
 */

const W = 270; // lebar lembar checkout
const H = 520; // tinggi lembar checkout
const PANEL = { x: 18, y: 90, w: 234, h: 252 };
const QR = { size: 116, pad: 10 };
const QR_BOX = QR.size + QR.pad * 2;
const QR_X = PANEL.x + (PANEL.w - QR_BOX) / 2;
const QR_Y = PANEL.y + 104;
const LIFT = 80; // jarak antar lapisan (px)
const QR_VALUE = "00020101021226590014ID.CO.CRAVEPAY.WWW0118936009153000000042520458125303360540615000058";

/* Kartu berdiri, menghadap ke kiri, dan condong ~18° ke kanan (atas ke kanan). */
const TILT = "rotateY(-28deg) rotateX(6deg) rotateZ(18deg)";

/*
 * Dengan rotateY negatif, translateZ menggeser lapisan ke kiri layar. Geseran ke kanan ini
 * mengimbanginya sebagian, jadi tiap lapisan tetap tampak melayang di atas tempatnya.
 */
const shift = (z: number) => ({ dx: z * 0.3, dy: -z * 0.16 });

const Layer: React.FC<{ z: number; x: number; y: number; w: number; h: number; className?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({
  z,
  x,
  y,
  w,
  h,
  className = "",
  style,
  children,
}) => {
  const { dx, dy } = shift(z);
  return (
    <div
      className={`absolute ${className}`}
      style={{ ...style, left: x + dx, top: y + dy, width: w, height: h, transform: `translateZ(${z}px)`, transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
};

const TimerDigit: React.FC<{ n: string }> = ({ n }) => (
  <span className="w-[19px] h-[26px] rounded-[6px] bg-[#2D3FE7]/10 flex items-center justify-center">{n}</span>
);

/** Lapisan 1: lembar checkout putih. */
const BaseSheet: React.FC = () => (
  <Layer z={0} x={0} y={0} w={W} h={H} className="rounded-[26px] bg-white border border-white shadow-[0_30px_60px_rgba(14,30,72,0.22)] overflow-hidden">
    <div className="px-[18px] pt-[18px] flex items-center gap-2.5">
      <span className="w-10 h-10 rounded-full bg-[#EEF1FF] border border-[#DCE2FF] flex items-center justify-center flex-shrink-0">
        <BrandLogoIcon size={22} />
      </span>
      <div className="leading-tight">
        <div className="text-[14px] font-bold text-[#0F172A]">Kopi Senja Dago</div>
        <div className="text-[11px] font-medium text-[#64748B] mt-0.5">Order INV-2026-0042</div>
      </div>
    </div>

    {/* jejak tempat panel QRIS */}
    <div
      className="absolute rounded-[18px] border-2 border-dashed border-[#C7CEF9] bg-[#F5F7FF]"
      style={{ left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h }}
    />

    <div className="absolute inset-x-[18px] bottom-[18px]">
      <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
        <span className="text-[12px] text-[#64748B]">Sisa waktu</span>
        <span className="flex items-center gap-0.5 text-[13px] font-extrabold text-[#2D3FE7] tabular-nums">
          <TimerDigit n="0" />
          <TimerDigit n="9" />
          <span className="px-px">:</span>
          <TimerDigit n="5" />
          <TimerDigit n="8" />
        </span>
      </div>
      <div className="flex items-center justify-between py-3">
        <span className="text-[12.5px] text-[#64748B]">Total</span>
        <span className="text-[19px] font-extrabold text-[#0F172A] tabular-nums">Rp 150.000</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon: Share2, label: "Bagikan" },
          { icon: Download, label: "Unduh QR" },
        ].map(({ icon: Icon, label }) => (
          <span key={label} className="h-9 rounded-[11px] bg-[#F1F5F9] text-[#0F172A] text-[11.5px] font-bold flex items-center justify-center gap-1.5">
            <Icon className="w-3.5 h-3.5" /> {label}
          </span>
        ))}
      </div>
    </div>
  </Layer>
);

/** Lapisan 2: panel QRIS biru brand. */
const QrisPanel: React.FC = () => (
  <Layer
    z={LIFT}
    x={PANEL.x}
    y={PANEL.y}
    w={PANEL.w}
    h={PANEL.h}
    className="rounded-[18px] overflow-hidden text-white shadow-[0_26px_44px_rgba(29,43,170,0.35)] border border-white/15"
    style={{ background: "linear-gradient(150deg, #4152F0 0%, #2D3FE7 55%, #2433C8 100%)" }}
  >
    <div className="pointer-events-none absolute -right-16 -top-20 w-[210px] h-[210px] rounded-full bg-white/10" />
    <div className="relative px-4 pt-4 text-center">
      <div className="flex items-center justify-between">
        <QrisLogoWhite className="h-4" />
        <span className="text-[9px] font-bold tracking-wide opacity-80">QR NOMINAL PAS</span>
      </div>
      <div className="mt-3 text-[14px] font-extrabold leading-tight">Kopi Senja Dago</div>
      <div className="text-[10px] font-medium opacity-75 mt-0.5">NMID: ID1020034567890</div>
    </div>
    {/* lubang tempat QR */}
    <div
      className="absolute rounded-[13px] bg-white/15 border border-white/30"
      style={{ left: QR_X - PANEL.x, top: QR_Y - PANEL.y, width: QR_BOX, height: QR_BOX }}
    />
  </Layer>
);

/** Lapisan 3: kode QR yang melayang. */
const QrTile: React.FC = () => {
  return (
    <Layer
      z={LIFT * 2}
      x={QR_X}
      y={QR_Y}
      w={QR_BOX}
      h={QR_BOX}
      className="rounded-[13px] bg-white shadow-[0_22px_40px_rgba(14,30,72,0.3)] border border-white"
      style={{ padding: QR.pad }}
    >
      <QRCodeSVG value={QR_VALUE} size={QR.size} level="M" marginSize={0} fgColor="#0F172A" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] bg-white flex items-center justify-center">
        <BrandLogoIcon size={22} />
      </span>
    </Layer>
  );
};

/** Popup checkout Crave Pay sebagai tumpukan 3 lapisan 3D di hero. */
export const IsoCardStack: React.FC = () => (
  <div className="relative select-none max-md:scale-[0.9] max-md:-translate-x-2 max-[380px]:scale-[0.84] max-[380px]:translate-x-0 lg:scale-[1.08]" style={{ width: W, height: H, perspective: "1500px" }} aria-hidden="true">
    {/* bayangan di lantai */}
    <div
      className="absolute pointer-events-none rounded-full"
      style={{
        left: 10,
        top: H - 20,
        width: W + 40,
        height: 60,
        background: "radial-gradient(ellipse at center, rgba(18,36,82,0.32) 0%, rgba(18,36,82,0.12) 55%, transparent 75%)",
        filter: "blur(12px)",
      }}
    />
    <div data-snap-stack className="absolute inset-0" style={{ width: W, height: H, transform: TILT, transformStyle: "preserve-3d" }}>
      <BaseSheet />
      <QrisPanel />
      <QrTile />
    </div>
  </div>
);
