import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeTabs } from "../../../components/docs/DocsCodeTabs";

export const HalamanBayarDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Integrasi Halaman Bayar (Redirect URL)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Alihkan pelanggan langsung ke halaman checkout mandiri hosted Crave Pay tanpa perlu menyematkan JavaScript di frontend aplikasimu.
        </p>
      </div>

      <DocsHeading id="cara-kerja-redirect" level={2}>
        Alur Redirect Sederhana
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Saat backend server-mu membuat tagihan baru via <code className="font-mono text-[12.5px] bg-slate-100 px-1 py-0.5 rounded">POST /invoices</code>, respons API langsung menyertakan field <code className="font-mono text-[12.5px] text-[#2D3FE7] font-bold">redirect_url</code>:
      </p>

      <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-[12.5px] my-3 break-all">
        https://pay.craveservices.my.id/i/ctk_live_xxxxxxxx?ck=pgk_pub_xxxxxxxx
      </div>

      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Backend-mu cukup mengarahkan (redirect HTTP 303 See Other) peramban pembeli ke URL tersebut. Sangat ideal untuk aplikasi web berbasis server-rendered seperti PHP/Laravel, Python/Django, Ruby on Rails, ASP.NET, atau Go.
      </p>

      <DocsHeading id="contoh-redirect-server" level={2}>
        Contoh Implementasi Backend
      </DocsHeading>

      <DocsCodeTabs
        tabs={[
          {
            label: "Node.js (Express)",
            language: "javascript",
            code: `app.post("/checkout", async (req, res) => {
  const order = await db.orders.findById(req.body.orderId);

  // Buat tagihan di Crave Pay
  const r = await fetch("https://crave-payment-services-57oz.vercel.app/api/v2/invoices", {
    method: "POST",
    headers: {
      "Authorization": \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ order_id: order.id, amount: order.total })
  });

  const { redirect_url } = await r.json();

  // Arahkan pelanggan ke halaman bayar Crave Pay
  res.redirect(303, redirect_url);
});`,
          },
          {
            label: "PHP (Laravel / Native)",
            language: "php",
            code: `<?php
// Di dalam controller checkout
$response = Http::withHeaders([
    'Authorization' => 'Bearer ' . config('services.cravepay.secret_key'),
    'Content-Type' => 'application/json',
])->post('https://crave-payment-services-57oz.vercel.app/api/v2/invoices', [
    'order_id' => $order->id,
    'amount' => $order->total_amount,
    'expires_in_minutes' => 15,
]);

$invoice = $response->json();

// Redirect pembeli ke halaman bayar Crave Pay
return redirect()->away($invoice['redirect_url']);
?>`,
          },
          {
            label: "HTML Form Biasa",
            language: "html",
            code: `<!-- Form sederhana tanpa memerlukan client-side JavaScript -->
<form method="POST" action="/checkout">
  <input type="hidden" name="orderId" value="INV-9901" />
  <button type="submit" class="btn-bayar">Bayar Tagihan Sekarang</button>
</form>`,
          },
        ]}
      />

      <DocsHeading id="fitur-halaman-bayar" level={2}>
        Fitur Halaman Bayar Mandiri
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Halaman bayar hosted Crave Pay dilengkapi berbagai fitur untuk memaksimalkan rasio konversi pembayaran tokomu:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <strong>Timer Hitung Mundur Real-Time:</strong> Menampilkan sisa waktu menit dan detik berlakunya QR secara presisi.
        </li>
        <li>
          <strong>Panduan Scan Lengkap:</strong> Pilihan tab untuk e-wallet (GoPay, OVO, DANA, ShopeePay) dengan petunjuk langkah scan yang disesuaikan.
        </li>
        <li>
          <strong>Tombol Unduh & Bagikan QR:</strong> Memudahkan pembeli di smartphone menyimpan gambar QR ke galeri foto untuk di-scan lewat menu upload e-wallet mereka.
        </li>
        <li>
          <strong>Indikator Deteksi Mutasi:</strong> Halaman otomatis mendeteksi ketika mutasi masuk dan beralih ke tampilan sukses tanpa perlu me-refresh browser.
        </li>
      </ul>

      <DocsCallout type="info" title="Masa Akses Token Checkout">
        URL halaman bayar dengan token checkout (<code className="font-mono">ctk_...</code>) dapat dibuka hingga 1 jam setelah tagihan kedaluwarsa. Hal ini memastikan pelanggan yang terlambat membuka link tetap mendapatkan kejelasan informasi bahwa tagihan sudah kedaluwarsa.
      </DocsCallout>
    </div>
  );
};
