import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { QrisCheckout, demoInvoice, type CheckoutState } from "../components/checkout/QrisCheckout";
import { useCheckoutThemes } from "../lib/checkoutTheme";
import { initialMerchants } from "../lib/data";

/**
 * Contoh halaman bayar (hosted checkout) yang nanti ada di pay.craveservices.my.id/i/:id.
 * Mode demo: tombol "Cek status" langsung menandai lunas.
 */
export default function PayDemo() {
  const [params] = useSearchParams();
  // ?m= merchant yang sedang diedit di Tampilan Checkout (temanya disalin ke browser ini)
  const id = params.get("m") ?? initialMerchants[0]!.id;
  const name = initialMerchants.find((m) => m.id === id)?.name ?? "Toko Kamu";
  const { themeFor } = useCheckoutThemes();
  const theme = { ...themeFor(id, name), layout: "card" as const };
  const [invoice, setInvoice] = useState(demoInvoice);
  const [state, setState] = useState<CheckoutState>("pending");

  const restart = () => {
    setInvoice(demoInvoice());
    setState("pending");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center sm:justify-center gap-4 p-0 sm:p-4 pb-4"
      style={{ background: theme.appearance === "dark" ? "#020617" : "#F3F6FA" }}
    >
      <QrisCheckout
        theme={theme}
        invoice={invoice}
        state={state}
        onCheck={() => setState("paid")}
        onCancel={() => setState("expired")}
        onRetry={restart}
        onDone={restart}
      />
      <p className={`text-[11.5px] ${theme.appearance === "dark" ? "text-[#64748B]" : "text-[#94A3B8]"}`}>
        Halaman contoh. QR ini bukan QRIS asli dan tidak bisa dibayar.
      </p>
    </div>
  );
}
