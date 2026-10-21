import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const ReferensiApiDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Referensi API Lengkap (API Reference)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Katalog lengkap endpoint publik RESTful API v2 Crave Pay beserta spesifikasi parameter dan skema respons.
        </p>
      </div>

      <DocsHeading id="tabel-endpoint" level={2}>
        Daftar Semua Endpoint
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Metode</th>
              <th className="py-3 px-4 font-semibold">Endpoint</th>
              <th className="py-3 px-4 font-semibold">Autentikasi</th>
              <th className="py-3 px-4 font-semibold">Fungsi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-bold text-[#16325B]">POST</td>
              <td className="py-3 px-4 font-mono text-[#0F172A]">/api/v2/invoices</td>
              <td className="py-3 px-4 font-mono text-[12px]">Secret Key (pgk_)</td>
              <td className="py-3 px-4">Membuat tagihan baru dan menghasilkan QRIS nominal pas.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-blue-700">GET</td>
              <td className="py-3 px-4 font-mono text-[#0F172A]">/api/v2/invoices/:id</td>
              <td className="py-3 px-4 font-mono text-[12px]">Secret Key (pgk_)</td>
              <td className="py-3 px-4">Mengambil status pembayaran terkini tagihan.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-blue-700">GET</td>
              <td className="py-3 px-4 font-mono text-[#0F172A]">/api/v2/merchant</td>
              <td className="py-3 px-4 font-mono text-[12px]">Secret Key (pgk_)</td>
              <td className="py-3 px-4">Melihat status kesiapan toko merchant yang terhubung ke aplikasi.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-[#16325B]">POST</td>
              <td className="py-3 px-4 font-mono text-[#0F172A]">/api/v2/invoices/:id/simulate</td>
              <td className="py-3 px-4 font-mono text-[12px]">Secret Key Test (pgk_test_)</td>
              <td className="py-3 px-4">Mensimulasikan status lunas / expired tagihan test.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-bold text-blue-700">GET</td>
              <td className="py-3 px-4 font-mono text-[#0F172A]">/api/v2/checkout/:token</td>
              <td className="py-3 px-4 font-mono text-[12px]">Client Key (pgk_pub_)</td>
              <td className="py-3 px-4">Dipakai internal oleh modal popup/halaman bayar via header X-Client-Key.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 1. POST /invoices */}
      <DocsHeading id="endpoint-post-invoices" level={2}>
        1. POST /api/v2/invoices
      </DocsHeading>
      <p className="text-[14px] text-[#475569]">
        Membuat tagihan baru dengan nominal terkunci.
      </p>
      <DocsCodeBlock
        language="bash"
        code={`curl -X POST "${GATEWAY_API}/invoices" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "order_id": "ORD-501",
    "amount": 25000,
    "expires_in_minutes": 10
  }'`}
      />
      <div className="text-[13.5px] text-[#475569] space-y-1 mt-2">
        <p><strong>Status Respons:</strong> 201 Created (baru) atau 200 OK (idempotent order_id sama).</p>
        <p><strong>Error Khusus:</strong> 409 ORDER_EXISTS (order_id sama nominal beda), 503 MERCHANT_DISCONNECTED, 503 QRIS_NOT_SET.</p>
      </div>

      {/* 2. GET /invoices/:id */}
      <DocsHeading id="endpoint-get-invoice" level={2}>
        2. GET /api/v2/invoices/:id
      </DocsHeading>
      <p className="text-[14px] text-[#475569]">
        Mengambil rincian status tagihan berdasarkan ID (<code className="font-mono text-[12px]">inv_...</code>).
      </p>
      <DocsCodeBlock
        language="bash"
        code={`curl -X GET "${GATEWAY_API}/invoices/inv_8f7e6d5c4b" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxx"`}
      />
      <p className="text-[13.5px] text-[#475569] mt-2">
        <strong>Status Respons:</strong> 200 OK. Bila tagihan tidak ditemukan: 404 NOT_FOUND.
      </p>

      {/* 3. GET /merchant */}
      <DocsHeading id="endpoint-get-merchant" level={2}>
        3. GET /api/v2/merchant
      </DocsHeading>
      <p className="text-[14px] text-[#475569]">
        Mengetahui apakah merchant ShopeePay yang ditautkan ke aplikasimu sedang terhubung dan siap menerima transaksi live.
      </p>
      <DocsCodeBlock
        language="bash"
        code={`curl -X GET "${GATEWAY_API}/merchant" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxx"`}
      />
      <p className="text-[14px] text-[#475569] mt-2">Contoh Respons 200 OK:</p>
      <DocsCodeBlock
        language="json"
        code={`{
  "merchant": {
    "name": "Kopi Crave Sudirman",
    "status": "connected",
    "static_qris_set": true
  }
}`}
      />

      {/* 4. POST /invoices/:id/simulate */}
      <DocsHeading id="endpoint-simulate" level={2}>
        4. POST /api/v2/invoices/:id/simulate
      </DocsHeading>
      <p className="text-[14px] text-[#475569]">
        Melunasi tagihan test tanpa discan. Hanya menerima <code className="font-mono text-[12px]">pgk_test_</code>.
      </p>
      <DocsCodeBlock
        language="bash"
        code={`curl -X POST "${GATEWAY_API}/invoices/inv_9a8b7c6d5e/simulate" \\
  -H "Authorization: Bearer pgk_test_xxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{"status": "paid"}'`}
      />
      <p className="text-[13.5px] text-[#475569] mt-2">
        <strong>Error Khusus:</strong> 403 LIVE_MODE (bila memakai live key), 409 NOT_PENDING (bila status bukan pending).
      </p>
    </div>
  );
};
