import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeTabs, DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const MulaiCepatDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Panduan Mulai Cepat (Quickstart)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Selesaikan integrasi pertamamu dan uji pembayaran QRIS dalam mode test hanya dalam 5 menit tanpa perlu menyambungkan rekening ShopeePay.
        </p>
      </div>

      <DocsCallout type="info" title="Merchant Sandbox Bawaan">
        Setiap organisasi di Crave Pay otomatis memiliki merchant <strong>Sandbox</strong>. Kamu bisa langsung menguji seluruh alur pembuatan tagihan, popup checkout, dan simulasi webhook tanpa menunggu verifikasi Shopee.
      </DocsCallout>

      <DocsHeading id="langkah-1-minta-akses" level={2}>
        Langkah 1: Masuk ke Console
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Akses console Crave Pay dibuka melalui mekanisme permintaan akses. Kunjungi halaman{" "}
        <a href="/minta-akses" className="text-[#2D5AA0] font-semibold underline">
          Minta Akses
        </a>{" "}
        dan masukkan email tokomu. Setelah disetujui, login ke console di{" "}
        <code className="font-mono text-[13px] bg-slate-100 px-1 py-0.5 rounded">pay.craveservices.my.id</code>.
      </p>

      <DocsHeading id="langkah-2-dapatkan-api-key" level={2}>
        Langkah 2: Ambil API Key Test
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Buka menu <strong>Aplikasi</strong> di sidebar console. Pilih aplikasi mode test (atau buat baru dengan merchant Sandbox). Di sana kamu akan menemukan:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>
          <strong>Secret Key Test</strong> (berawalan <code className="font-mono text-[12px] text-[#2D5AA0]">pgk_test_</code>) — simpan di file <code className="font-mono text-[12px]">.env</code> server-mu.
        </li>
        <li>
          <strong>Client Key Test</strong> (berawalan <code className="font-mono text-[12px] text-[#16325B]">pgk_pub_test_</code>) — untuk komponen frontend browser.
        </li>
      </ul>

      <DocsHeading id="langkah-3-buat-tagihan" level={2}>
        Langkah 3: Buat Tagihan Pertama
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Kirimkan request pembuatan tagihan dari terminal atau kode backend server-mu:
      </p>

      <DocsCodeTabs
        tabs={[
          {
            label: "cURL",
            language: "bash",
            code: `curl -X POST "${GATEWAY_API}/invoices" \\
  -H "Authorization: Bearer pgk_test_YOUR_SECRET_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "order_id": "ORDER-DEMO-01",
    "amount": 50000,
    "expires_in_minutes": 10
  }'`,
          },
          {
            label: "Node.js (Fetch)",
            language: "javascript",
            code: `const response = await fetch("${GATEWAY_API}/invoices", {
  method: "POST",
  headers: {
    "Authorization": \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    order_id: "ORDER-DEMO-01",
    amount: 50000,
    expires_in_minutes: 10
  })
});

const invoice = await response.json();
console.log("Invoice ID:", invoice.id);
console.log("Link Bayar:", invoice.redirect_url);`,
          },
        ]}
      />

      <p className="text-[14px] text-[#475569] leading-relaxed mt-2">
        Contoh respons sukses HTTP 201:
      </p>
      <DocsCodeBlock
        language="json"
        code={`{
  "id": "inv_9a8b7c6d5e",
  "order_id": "ORDER-DEMO-01",
  "amount": 50000,
  "status": "pending",
  "qris_string": "CRAVEPAY-TEST|ORDER-DEMO-01|50000",
  "qris_image_base64": "data:image/png;base64,iVBORw0KGgo...",
  "created_at": "2026-10-22T08:00:00Z",
  "expires_at": "2026-10-22T08:10:00Z",
  "mode": "test",
  "token": "ctk_test_1234567890",
  "redirect_url": "https://pay.craveservices.my.id/i/ctk_test_1234567890?ck=pgk_pub_test_..."
}`}
      />

      <DocsHeading id="langkah-4-buka-halaman-bayar" level={2}>
        Langkah 4: Buka Halaman Bayar
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Salin nilai <code className="font-mono text-[12.5px] text-[#2D5AA0]">redirect_url</code> dari respons di atas dan buka di tab peramban barumu. Kamu akan melihat tampilan halaman checkout resmi Crave Pay dengan pita penanda kuning <strong>"MODE TEST"</strong>.
      </p>

      <DocsHeading id="langkah-5-simulasikan-lunas" level={2}>
        Langkah 5: Simulasikan Pembayaran Lunas
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Karena ini adalah mode test, QR code tidak dapat dan tidak perlu discan dengan uang sungguhan. Kamu dapat melunasi tagihan secara instan menggunakan endpoint simulasi:
      </p>

      <DocsCodeBlock
        language="bash"
        code={`curl -X POST "${GATEWAY_API}/invoices/inv_9a8b7c6d5e/simulate" \\
  -H "Authorization: Bearer pgk_test_YOUR_SECRET_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"status": "paid"}'`}
      />

      <p className="text-[14px] text-[#475569] leading-relaxed mt-2">
        Atau buka menu <strong>Tagihan</strong> di console dan klik tombol <strong>"Simulasi Lunas"</strong> pada baris tagihan tersebut. Seketika status tagihan akan berubah menjadi <code className="font-bold text-[#16325B]">paid</code> dan webhook otomatis terkirim ke server-mu!
      </p>

      <DocsCallout type="peringatan" title="Endpoint Simulasi Khusus Test">
        Endpoint <code className="font-mono">/simulate</code> hanya menerima secret key test (<code className="font-mono">pgk_test_</code>). Memanggil endpoint ini menggunakan key live akan menghasilkan error HTTP 403 <code className="font-mono">LIVE_MODE</code>.
      </DocsCallout>
    </div>
  );
};
