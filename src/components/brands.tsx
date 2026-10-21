/**
 * Logo e-wallet & QRIS dari public/brands.
 *  - logo/  : logo lengkap (wordmark) → landing, kartu bayar, pilihan merchant saat menghubungkan
 *  - icon/  : ikon bulat/minimalis → penanda merchant yang sudah terhubung di console
 */

export type WalletId = "shopeepay" | "gopay" | "ovo" | "dana";

export interface WalletBrand {
  id: WalletId;
  name: string;
  color: string;
  /** Langkah singkat membayar QRIS dari aplikasi ini. */
  scanHint: string;
}

export const WALLETS: WalletBrand[] = [
  { id: "gopay", name: "GoPay", color: "#00AED6", scanHint: "Buka Gojek/GoPay → Bayar → scan QR" },
  { id: "ovo", name: "OVO", color: "#4C3494", scanHint: "Buka OVO → Scan → arahkan ke QR" },
  { id: "dana", name: "DANA", color: "#118EEA", scanHint: "Buka DANA → Pindai → arahkan ke QR" },
  { id: "shopeepay", name: "ShopeePay", color: "#EE4D2D", scanHint: "Buka Shopee → ShopeePay → Scan → arahkan ke QR" },
];

export const walletById = (id: WalletId) => WALLETS.find((w) => w.id === id)!;

/** Logo lengkap (wordmark). Tinggi diatur lewat className, lebar mengikuti. */
export function WalletLogo({ id, className = "h-5" }: { id: WalletId | "qris"; className?: string }) {
  const name = id === "qris" ? "QRIS" : walletById(id).name;
  return <img src={`/brands/logo/${id}.png`} alt={name} className={`${className} w-auto object-contain select-none`} draggable={false} />;
}

/** Logo QRIS putih untuk latar berwarna. */
export function QrisLogoWhite({ className = "h-4" }: { className?: string }) {
  return <img src="/brands/logo/qris-white.png" alt="QRIS" className={`${className} w-auto object-contain select-none`} draggable={false} />;
}

/** Ikon bulat minimalis untuk identitas merchant terhubung. */
export function WalletIcon({ id, size = 36, className = "" }: { id: WalletId; size?: number; className?: string }) {
  return (
    <img
      src={`/brands/icon/${id}.png`}
      alt={walletById(id).name}
      width={size}
      height={size}
      className={`rounded-full flex-shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
}

/** Ikon penyedia merchant yang terhubung (saat ini semua lewat ShopeePay). */
export function MerchantIcon({ provider = "shopeepay", size = 36 }: { provider?: WalletId; size?: number }) {
  return <WalletIcon id={provider} size={size} />;
}
