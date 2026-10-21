import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCodeTabs, DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const MembuatTagihanDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Membuat Tagihan (Create Invoice)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Panggil endpoint pembuatan tagihan untuk menghasilkan QRIS dinamis nominal pas, token checkout, dan tautan halaman pembayaran.
        </p>
      </div>

      <div className="flex items-center gap-2.5 font-mono text-[14px] bg-[#0F172A] text-white p-3.5 rounded-xl">
        <span className="px-2 py-0.5 rounded bg-[#16325B] text-white font-bold text-[11px]">POST</span>
        <span className="text-[#8EC5FF]">{GATEWAY_API}/invoices</span>
      </div>

      <DocsHeading id="request-headers" level={2}>
        Request Headers
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Header</th>
              <th className="py-3 px-4 font-semibold">Nilai</th>
              <th className="py-3 px-4 font-semibold">Keterangan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">Authorization</td>
              <td className="py-3 px-4 font-mono text-[#2D5AA0]">Bearer &lt;secret_key&gt;</td>
              <td className="py-3 px-4">Secret key live (pgk_) atau test (pgk_test_)</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">Content-Type</td>
              <td className="py-3 px-4 font-mono">application/json</td>
              <td className="py-3 px-4">Format muatan request</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="request-body" level={2}>
        Request Body (JSON)
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Field</th>
              <th className="py-3 px-4 font-semibold">Tipe</th>
              <th className="py-3 px-4 font-semibold">Wajib?</th>
              <th className="py-3 px-4 font-semibold">Aturan & Batasan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">order_id</td>
              <td className="py-3 px-4 font-mono text-slate-500">string</td>
              <td className="py-3 px-4 font-bold text-[#2D5AA0]">Ya</td>
              <td className="py-3 px-4">1–100 karakter. Nomor pesanan unik dari database aplikasimu.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">amount</td>
              <td className="py-3 px-4 font-mono text-slate-500">integer</td>
              <td className="py-3 px-4 font-bold text-[#2D5AA0]">Ya</td>
              <td className="py-3 px-4">Nominal dalam Rupiah (Rp1 hingga Rp100.000.000). Tanpa desimal.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#0F172A]">expires_in_minutes</td>
              <td className="py-3 px-4 font-mono text-slate-500">integer</td>
              <td className="py-3 px-4 text-slate-400">Tidak</td>
              <td className="py-3 px-4">1–60 menit. Masa berlaku QRIS sebelum kedaluwarsa. Default: <strong>10</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="idempotensi" level={2}>
        Idempotensi Pembuatan Tagihan
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Crave Pay menjamin idempotensi berdasarkan kombinasi <code className="font-mono text-[12.5px] bg-slate-100 px-1 py-0.5 rounded">order_id</code> dan aplikasi:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <strong>HTTP 201 Created:</strong> Dihasilkan saat tagihan baru pertama kali dibuat.
        </li>
        <li>
          <strong>HTTP 200 OK (Idempotent):</strong> Jika request dikirim ulang dengan <code className="font-mono text-[12px]">order_id</code> dan <code className="font-mono text-[12px]">amount</code> yang persis sama, gateway akan mengembalikan data tagihan yang sudah ada tanpa membuat tagihan ganda.
        </li>
        <li>
          <strong>HTTP 409 Conflict (ORDER_EXISTS):</strong> Jika <code className="font-mono text-[12px]">order_id</code> yang sama dikirimkan dengan nominal <code className="font-mono text-[12px]">amount</code> yang berbeda, request akan ditolak untuk mencegah kesalahan transaksi.
        </li>
      </ul>

      <DocsHeading id="contoh-kode" level={2}>
        Contoh Pembuatan Tagihan
      </DocsHeading>

      <DocsCodeTabs
        tabs={[
          {
            label: "cURL",
            language: "bash",
            code: `curl -X POST "${GATEWAY_API}/invoices" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxxxxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "order_id": "INV-2026-001",
    "amount": 75000,
    "expires_in_minutes": 15
  }'`,
          },
          {
            label: "Node.js (Express/Backend)",
            language: "javascript",
            code: `// Ambil pesanan dari databasemu (JANGAN ambil nominal dari frontend browser)
const order = await db.orders.findById(req.body.orderId);

const response = await fetch("${GATEWAY_API}/invoices", {
  method: "POST",
  headers: {
    "Authorization": \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    order_id: String(order.id),
    amount: order.totalAmount,
    expires_in_minutes: 15
  })
});

const invoice = await response.json();
if (!response.ok) {
  throw new Error(invoice.error || "Gagal membuat tagihan");
}

// Kirim token ke frontend atau redirect pelanggan
res.json({ token: invoice.token, redirectUrl: invoice.redirect_url });`,
          },
          {
            label: "PHP",
            language: "php",
            code: `<?php
$data = [
    "order_id" => "INV-2026-001",
    "amount" => 75000,
    "expires_in_minutes" => 15
];

$ch = curl_init("${GATEWAY_API}/invoices");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer " . getenv("CRAVEPAY_SECRET_KEY"),
    "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$result = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$invoice = json_decode($result, true);
?>`,
          },
        ]}
      />

      <DocsHeading id="respons-tagihan" level={2}>
        Struktur Respons Tagihan (201 / 200)
      </DocsHeading>
      <DocsCodeBlock
        language="json"
        code={`{
  "id": "inv_8f7e6d5c4b",
  "order_id": "INV-2026-001",
  "amount": 75000,
  "status": "pending",
  "qris_string": "00020101021226680014ID.LINKAJA.WWW0118936009110022334455...",
  "qris_image_base64": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "created_at": "2026-10-22T08:30:00Z",
  "expires_at": "2026-10-22T08:45:00Z",
  "mode": "live",
  "token": "ctk_live_a1b2c3d4e5f6",
  "redirect_url": "https://pay.craveservices.my.id/i/ctk_live_a1b2c3d4e5f6?ck=pgk_pub_..."
}`}
      />

      <DocsHeading id="kemungkinan-error" level={2}>
        Error Khusus Pembuatan Tagihan
      </DocsHeading>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>
          <code className="font-mono font-bold text-[#16325B]">503 MERCHANT_DISCONNECTED</code>: Merchant ShopeePay tokomu sedang terputus atau sesi login OTP habis. Masuk ke console untuk login ulang.
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">503 QRIS_NOT_SET</code>: QRIS statis tokomu belum diatur di menu Merchant console.
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">409 ORDER_EXISTS</code>: Nomor pesanan <code className="font-mono">order_id</code> sudah pernah dibuat dengan nominal berbeda.
        </li>
      </ul>
    </div>
  );
};
