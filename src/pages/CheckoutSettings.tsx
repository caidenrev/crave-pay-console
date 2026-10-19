import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ExternalLink, RotateCcw } from "lucide-react";
import { CheckoutPreview } from "../components/checkout/CheckoutPreview";
import { Segmented, ThemeEditor } from "../components/checkout/ThemeEditor";
import { renderAvatar } from "../components/art";
import { panelClass, softBtn } from "../components/dashboard/styles";
import { CodeBlock } from "../components/dashboard/ui";
import { useCheckoutThemes } from "../lib/checkoutTheme";
import { initialApps, initialMerchants } from "../lib/data";
import { POPUP_BROWSER, POPUP_SERVER, REDIRECT_BROWSER, REDIRECT_SERVER, WEBHOOK_SERVER } from "../content/integration";

function StepTitle({ n, title, hint }: { n: number; title: string; hint: string }) {
  return (
    <div className="flex items-start gap-2.5 mb-2">
      <span className="w-6 h-6 rounded-full bg-[#DCE2FF] text-[#2D3FE7] text-[12px] font-extrabold flex items-center justify-center flex-shrink-0">{n}</span>
      <div>
        <div className="text-[13px] font-bold text-[#0F172A]">{title}</div>
        <div className="text-[11.5px] text-[#64748B]">{hint}</div>
      </div>
    </div>
  );
}

/** Pengaturan tampilan checkout QRIS per merchant, dengan pratinjau langsung. */
export default function CheckoutSettings() {
  const { themeFor, saveTheme, resetTheme } = useCheckoutThemes();
  const [merchantId, setMerchantId] = useState(initialMerchants[0]!.id);
  const merchant = initialMerchants.find((m) => m.id === merchantId)!;
  const theme = themeFor(merchant.id, merchant.name);
  // Client key yang dipakai contoh kode: aplikasi live merchant ini, kalau ada.
  const merchantApps = initialApps.filter((a) => a.merchantId === merchant.id);
  const app = merchantApps.find((a) => a.mode === "live") ?? merchantApps[0];
  const [embed, setEmbed] = useState<"popup" | "redirect">(theme.layout === "card" ? "redirect" : "popup");

  // Contoh kode mengikuti bentuk tampilan yang dipilih.
  useEffect(() => setEmbed(theme.layout === "card" ? "redirect" : "popup"), [theme.layout]);

  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A] antialiased py-5 px-4 sm:px-6 lg:px-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="w-full max-w-[1340px] mx-auto">
        <div className="mb-4 rounded-[14px] bg-[#FEF3C7] px-4 py-2 text-[12px] font-medium text-[#92400E]">
          <b>Mode demo:</b> tema disimpan di browser ini saja. Setelah backend konsol siap, tema disimpan di gateway dan dipakai halaman bayar sungguhan.
        </div>

        <header className="bg-white rounded-[24px] card-shadow px-5 py-4 flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              aria-label="Kembali ke dashboard"
              className="w-9 h-9 rounded-full bg-[#F3F6FA] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569]"
            >
              <ChevronLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-[18px] font-extrabold tracking-tight">Tampilan Checkout</h1>
              <p className="text-[12.5px] text-[#64748B]">Atur popup dan halaman bayar QRIS untuk tiap merchant.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto max-w-full" role="tablist" aria-label="Pilih merchant">
            {initialMerchants.map((m) => {
              const active = m.id === merchantId;
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMerchantId(m.id)}
                  className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-[12.5px] whitespace-nowrap cursor-pointer transition-colors ${
                    active ? "border-[#2D3FE7] bg-[#EEF1FF] font-bold text-[#2D3FE7]" : "border-[#E2E8F0] font-medium text-[#334155] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <span className="scale-75 -my-1">{renderAvatar(m.avatarType)}</span>
                  {m.name}
                </button>
              );
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-5 items-start">
          <div className="bg-white rounded-[24px] card-shadow px-5 py-1 lg:sticky lg:top-5">
            <ThemeEditor theme={theme} onChange={(t) => saveTheme(merchant.id, t)} />
            <div className="py-4 flex items-center justify-between gap-3">
              <span className="text-[11.5px] text-[#64748B]">Perubahan tersimpan otomatis.</span>
              <button type="button" onClick={() => resetTheme(merchant.id)} className={`${softBtn} inline-flex items-center gap-1.5`}>
                <RotateCcw className="w-3.5 h-3.5" /> Atur ulang
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5 min-w-0">
            <div className={panelClass}>
              <div className="flex items-center justify-between gap-3 mb-4">
                <h2 className="text-[16px] font-bold">Pratinjau</h2>
                <Link
                  to={`/pay/demo?m=${encodeURIComponent(merchant.id)}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#2D3FE7] hover:underline"
                >
                  Buka halaman bayar contoh <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
              <CheckoutPreview key={merchant.id} theme={theme} />
            </div>

            <div className={panelClass}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
                <h2 className="text-[16px] font-bold">Pasang di aplikasimu</h2>
                <div className="w-full sm:w-[280px]">
                  <Segmented
                    ariaLabel="Cara pasang"
                    value={embed}
                    onChange={setEmbed}
                    options={[
                      { value: "popup", label: "Popup (JS)" },
                      { value: "redirect", label: "Halaman bayar" },
                    ]}
                  />
                </div>
              </div>
              <p className="text-[12.5px] text-[#64748B] mb-4">
                {embed === "popup"
                  ? "Popup muncul di atas halaman tokomu, seperti Snap di Midtrans: server membuat tagihan dengan secret key, browser membuka popup dengan client key. Tampilannya otomatis memakai tema merchant ini."
                  : "Arahkan pelanggan ke halaman bayar Crave Pay. Cocok kalau aplikasimu tidak bisa memasang JavaScript."}
              </p>
              <div className="mb-5 rounded-[14px] bg-[#F3F6FA] px-4 py-3 text-[12px] text-[#334155] leading-relaxed">
                Cukup <b>2 key</b>: secret key di server dan client key di halaman. <b>Token</b> dibuat otomatis setiap kali server membuat tagihan
                (seperti Snap Token di Midtrans), berlaku untuk satu tagihan saja. Contoh memakai Node/Express; <code className="font-mono">order.id</code> dan{" "}
                <code className="font-mono">order.total</code> diambil dari pesanan di database-mu.
              </div>
              <div className="space-y-5">
                <div>
                  <StepTitle
                    n={1}
                    title="Server: buat tagihan dari pesanan"
                    hint="Simpan secret key di env CRAVEPAY_SECRET_KEY. Sama seperti Server Key di Midtrans."
                  />
                  <CodeBlock code={embed === "popup" ? POPUP_SERVER : REDIRECT_SERVER} />
                </div>
                <div>
                  <StepTitle
                    n={2}
                    title={embed === "popup" ? "Browser: tombol Bayar membuka popup" : "Browser: tombol Bayar"}
                    hint={
                      embed === "redirect"
                        ? "Form biasa yang memanggil route di langkah 1; pelanggan diarahkan ke halaman bayar."
                        : app
                          ? `Client key ${app.name} sudah terisi. Sama seperti Client Key di Midtrans.`
                          : "Merchant ini belum punya aplikasi; buat API key dulu untuk mendapat client key."
                    }
                  />
                  <CodeBlock code={embed === "popup" ? POPUP_BROWSER(app?.clientKey ?? "pgk_pub_live_xxxxxxxxxxxx") : REDIRECT_BROWSER} />
                </div>
                <div>
                  <StepTitle n={3} title="Server: tandai pesanan lunas" hint="Percayai webhook atau cek status dari server, bukan onSuccess di browser." />
                  <CodeBlock code={WEBHOOK_SERVER} />
                </div>
              </div>
              <p className="mt-4 text-[11.5px] text-[#92400E] bg-[#FEF3C7] rounded-[12px] px-3 py-2">
                Rancangan API: client key, <code className="font-mono">token</code>, <code className="font-mono">redirect_url</code>,{" "}
                <code className="font-mono">checkout.js</code>, dan webhook belum tersedia di gateway. Buat tagihan dan cek status dengan secret key sudah bisa dipakai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
