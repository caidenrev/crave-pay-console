import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCodeTabs, DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const CekStatusDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Cek Status Tagihan (Check Invoice Status)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Ambil status terbaru tagihan secara langsung dari server-mu. Berguna untuk polling atau pengecekan manual saat webhook belum diterima.
        </p>
      </div>

      <div className="flex items-center gap-2.5 font-mono text-[14px] bg-[#0F172A] text-white p-3.5 rounded-xl">
        <span className="px-2 py-0.5 rounded bg-[#8EC5FF] text-[#16325B] font-bold text-[11px]">GET</span>
        <span className="text-[#8EC5FF]">{GATEWAY_API}/invoices/:id</span>
      </div>

      <DocsHeading id="autentikasi-dan-akses" level={2}>
        Autentikasi & Hak Akses
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Panggilan ini wajib menyertakan secret key aplikasi yang membuat tagihan tersebut di header <code className="font-mono text-[13px]">Authorization: Bearer &lt;secret_key&gt;</code>. Memanggil tagihan milik aplikasi lain atau ID tagihan yang tidak dikenal akan mengembalikan HTTP 404 <code className="font-mono">NOT_FOUND</code>.
      </p>

      <DocsHeading id="contoh-request" level={2}>
        Contoh Request
      </DocsHeading>

      <DocsCodeTabs
        tabs={[
          {
            label: "cURL",
            language: "bash",
            code: `curl -X GET "${GATEWAY_API}/invoices/inv_8f7e6d5c4b" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxxxxxxxxxx"`,
          },
          {
            label: "Node.js",
            language: "javascript",
            code: `const invoiceId = "inv_8f7e6d5c4b";

const res = await fetch(\`${GATEWAY_API}/invoices/\${invoiceId}\`, {
  headers: {
    "Authorization": \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`
  }
});

const data = await res.json();
console.log("Status tagihan saat ini:", data.status);`,
          },
          {
            label: "PHP",
            language: "php",
            code: `<?php
$invoiceId = "inv_8f7e6d5c4b";
$ch = curl_init("${GATEWAY_API}/invoices/" . $invoiceId);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer " . getenv("CRAVEPAY_SECRET_KEY")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);

$invoice = json_decode($response, true);
?>`,
          },
        ]}
      />

      <DocsHeading id="respons-lunas" level={2}>
        Struktur Respons Tagihan Lunas (Paid)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Saat tagihan telah dibayar dan mutasi ShopeePay cocok, objek respons akan menyertakan data pelunasan:
      </p>
      <DocsCodeBlock
        language="json"
        code={`{
  "id": "inv_8f7e6d5c4b",
  "order_id": "INV-2026-001",
  "amount": 75000,
  "status": "paid",
  "created_at": "2026-10-22T08:30:00Z",
  "expires_at": "2026-10-22T08:45:00Z",
  "paid_at": "2026-10-22T08:32:15Z",
  "transaction_id": "TRX-SHOPEE-998877",
  "payment_type": "SHOPEEPAY_MUTATION",
  "mode": "live"
}`}
      />

      <DocsHeading id="penanganan-warning" level={2}>
        Field Warning Saat Status Pending
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Jika tagihan masih berstatus <code className="font-mono text-[12.5px] font-bold text-[#475569] bg-[#F1F4FA] px-1 py-0.5 rounded">pending</code> dan gateway sedang mengalami kendala sinkronisasi dengan mutasi Shopee, respons tetap mengembalikan HTTP 200 dengan tambahan field <code className="font-mono font-bold text-[#16325B]">warning</code>:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>
          <code className="font-mono font-bold text-[#16325B]">MERCHANT_DISCONNECTED</code>: Akun ShopeePay merchant tidak terhubung.
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">SHOPEE_UNAVAILABLE</code>: Layanan Shopee Partner sedang dalam pemeliharaan atau tidak dapat dijangkau.
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">SESSION_INVALID</code>: Sesi login toko di Shopee habis dan membutuhkan login OTP ulang di console.
        </li>
      </ul>
      <p className="text-[14px] text-[#64748B] mt-2">
        Jika menerima warning di atas saat tagihan pending, jangan gagalkan pesanan. Sistem gateway akan otomatis mencoba mengecek mutasi kembali saat koneksi pulih.
      </p>

      <DocsHeading id="strategi-polling" level={2}>
        Praktik Terbaik Polling
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Meskipun Crave Pay menyediakan webhook, aplikasi frontend atau kasir desktop dapat melakukan polling status secara berkala (misalnya setiap 3 hingga 5 detik). Hentikan polling segera setelah status tagihan berubah menjadi <code className="font-mono text-[#16325B] font-bold">paid</code> atau <code className="font-mono text-slate-500 font-bold">expired</code>.
      </p>
    </div>
  );
};
