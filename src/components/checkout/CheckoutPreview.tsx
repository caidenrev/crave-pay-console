import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { CheckoutTheme } from "../../lib/checkoutTheme";
import { CheckoutOverlay, QrisCheckout, demoInvoice, type CheckoutState } from "./QrisCheckout";
import { Segmented } from "./ThemeEditor";

/** Kerangka halaman toko palsu di belakang popup. */
function FakeStorePage({ name }: { name: string }) {
  return (
    <div className="p-6 space-y-4" aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="text-[15px] font-extrabold text-[#0F172A]">{name}</div>
        <div className="flex gap-3">
          <div className="h-2.5 w-12 rounded-full bg-[#E2E8F0]" />
          <div className="h-2.5 w-12 rounded-full bg-[#E2E8F0]" />
        </div>
      </div>
      <div className="grid grid-cols-[1fr_200px] gap-4 max-[640px]:grid-cols-1">
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-[14px] p-3 border border-[#E2E8F0]">
              <div className="w-12 h-12 rounded-[10px] bg-[#E2E8F0]" />
              <div className="flex-1 space-y-2">
                <div className="h-2.5 w-2/3 rounded-full bg-[#E2E8F0]" />
                <div className="h-2.5 w-1/3 rounded-full bg-[#F1F5F9]" />
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-[14px] p-4 border border-[#E2E8F0] space-y-3 h-fit">
          <div className="h-2.5 w-1/2 rounded-full bg-[#E2E8F0]" />
          <div className="h-2.5 w-full rounded-full bg-[#F1F5F9]" />
          <div className="h-9 rounded-[10px] bg-[#CBD5E1]" />
        </div>
      </div>
    </div>
  );
}

/** Pratinjau langsung: bingkai browser, pilihan status, dan ukuran layar. */
export function CheckoutPreview({ theme }: { theme: CheckoutTheme }) {
  const [state, setState] = useState<CheckoutState>("pending");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [invoice, setInvoice] = useState(demoInvoice);
  const [closed, setClosed] = useState(false);

  const restart = () => {
    setInvoice(demoInvoice());
    setState("pending");
    setClosed(false);
  };

  const box = (
    <QrisCheckout
      theme={theme}
      invoice={invoice}
      state={state}
      onCheck={() => setState("paid")}
      onCancel={() => setClosed(true)}
      onClose={theme.layout === "popup" ? () => setClosed(true) : undefined}
      onRetry={restart}
      onDone={() => setClosed(true)}
      variant={device === "mobile" ? "sheet" : "card"}
      contained
    />
  );
  const url = theme.layout === "popup" ? "tokokamu.id/checkout" : "pay.craveservices.my.id/i/inv_8f2k1x";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="w-full sm:w-[300px]">
          <Segmented
            ariaLabel="Status pratinjau"
            value={state}
            onChange={(v) => {
              if (v === "pending") restart();
              else setState(v);
              setClosed(false);
            }}
            options={[
              { value: "pending", label: "Menunggu" },
              { value: "paid", label: "Lunas" },
              { value: "expired", label: "Kedaluwarsa" },
            ]}
          />
        </div>
        <div className="flex items-center gap-1 bg-[#F3F6FA] rounded-full p-1" role="radiogroup" aria-label="Ukuran layar">
          {(
            [
              { v: "desktop", icon: Monitor, label: "Desktop" },
              { v: "mobile", icon: Smartphone, label: "Ponsel" },
            ] as const
          ).map(({ v, icon: Icon, label }) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={device === v}
              aria-label={label}
              title={label}
              onClick={() => setDevice(v)}
              className={`w-9 h-8 rounded-full flex items-center justify-center cursor-pointer ${device === v ? "bg-white text-[#2D3FE7] shadow-sm" : "text-[#64748B]"}`}
            >
              <Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      <div className={`mx-auto transition-all duration-300 ${device === "mobile" ? "max-w-[390px]" : "max-w-full"}`}>
        <div className="rounded-[18px] border border-[#E2E8F0] overflow-hidden bg-white">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FCA5A5]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FCD34D]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#86EFAC]" />
            </span>
            <span className="flex-1 truncate text-center text-[11.5px] text-[#64748B] bg-white rounded-full px-3 py-1 border border-[#E2E8F0]">{url}</span>
          </div>

          <div className="relative min-h-[780px] bg-[#F3F6FA]">
            {theme.layout === "popup" ? (
              <>
                <FakeStorePage name={theme.displayName} />
                {!closed && (
                  <CheckoutOverlay contained variant={device === "mobile" ? "sheet" : "card"}>
                    {box}
                  </CheckoutOverlay>
                )}
              </>
            ) : (
              !closed && (
                <div className={`flex min-h-[780px] ${device === "mobile" ? "" : "items-center justify-center p-6"}`}>
                  {device === "mobile" ? <div className="w-full min-h-[780px] flex">{box}</div> : box}
                </div>
              )
            )}
            {closed && (
              <div className="absolute inset-x-0 bottom-6 flex justify-center">
                <button type="button" onClick={restart} className="px-4 py-2 rounded-full bg-[#0F172A] text-white text-[12.5px] font-bold shadow-lg cursor-pointer">
                  Tampilkan lagi
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
