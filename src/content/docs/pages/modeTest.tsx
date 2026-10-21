import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const ModeTestDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Mode Test & Simulasi Sandbox
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Uji seluruh alur pembayaran dari awal hingga akhir tanpa risiko finansial atau kebutuhan menghubungkan akun ShopeePay sungguhan.
        </p>
      </div>

      <DocsHeading id="karakteristik-mode-test" level={2}>
        Karakteristik Mode Test
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Saat kamu menggunakan secret key dengan awalan <code className="font-mono text-[#2D5AA0] font-bold">pgk_test_</code>, gateway Crave Pay beroperasi dalam lingkungan pengujian:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <strong>Tidak Mengecek Mutasi ShopeePay:</strong> Aplikasi mode test tidak pernah membaca rekening riil dan tidak membutuhkan akun Shopee Partner terhubung.
        </li>
        <li>
          <strong>QR Palsu yang Aman:</strong> String QR yang dihasilkan berisi format teks <code className="font-mono text-[12px]">CRAVEPAY-TEST|...</code>. Jika pelanggan mencoba memindainya dengan m-banking, aplikasi bank akan menampilkan pesan QR tidak valid sehingga dana tidak akan terpotong.
        </li>
        <li>
          <strong>Banner Peringatan:</strong> Halaman pembayaran mandiri (<code className="font-mono text-[12px]">redirect_url</code>) dan popup modal otomatis menampilkan pita penanda mencolok bertuliskan <strong>"MODE TEST"</strong>.
        </li>
        <li>
          <strong>Webhook Tetap Dikirim:</strong> Notifikasi webhook tetap dikirimkan ke server-mu secara nyata dengan tanda <code className="font-mono text-[12px]">"mode": "test"</code> di dalam payload.
        </li>
      </ul>

      <DocsHeading id="merchant-sandbox" level={2}>
        Merchant Sandbox Bawaan
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Setiap organisasi yang dibuat di Crave Pay otomatis memiliki merchant bernama <strong>Sandbox</strong>. Merchant ini siap digunakan oleh aplikasi mode test tanpa perlu melakukan login OTP atau mengunggah QRIS statis.
      </p>

      <DocsHeading id="endpoint-simulasi" level={2}>
        Endpoint Simulasi Pelunasan
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Karena QRIS mode test tidak dapat dibayar dengan uang asli, kamu dapat mengubah status tagihan menjadi lunas atau kedaluwarsa secara terprogram menggunakan endpoint simulasi:
      </p>

      <div className="flex items-center gap-2.5 font-mono text-[14px] bg-[#0F172A] text-white p-3.5 rounded-xl my-3">
        <span className="px-2 py-0.5 rounded bg-[#16325B] text-white font-bold text-[11px]">POST</span>
        <span className="text-[#8EC5FF]">{GATEWAY_API}/invoices/:id/simulate</span>
      </div>

      <DocsCodeBlock
        language="bash"
        code={`curl -X POST "${GATEWAY_API}/invoices/inv_9a8b7c6d5e/simulate" \\
  -H "Authorization: Bearer pgk_test_YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "status": "paid"
  }'`}
      />

      <p className="text-[14.5px] text-[#475569] leading-relaxed mt-4">
        Parameter body request:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li><code className="font-mono font-bold text-[#0F172A]">status</code>: <code className="font-mono text-[#16325B] font-bold">"paid"</code> (bawaan) atau <code className="font-mono text-slate-500 font-bold">"expired"</code>.</li>
      </ul>

      <p className="text-[14px] text-[#475569] mt-3">
        Hasil pelunasan simulasi akan mencatat <code className="font-mono text-[12px]">transaction_id</code> yang diawali kata <code className="font-mono text-[12px] font-bold text-[#2D5AA0]">TEST</code> dan tipe pembayaran <code className="font-mono text-[12px]">payment_type: "SIMULATED"</code>.
      </p>

      <DocsCallout type="peringatan" title="Penolakan pada Mode Live">
        Memanggil endpoint <code className="font-mono">/simulate</code> dengan secret key live (<code className="font-mono">pgk_...</code>) akan langsung ditolak dengan status HTTP 403 <code className="font-mono">LIVE_MODE</code>. Selain itu, tagihan yang sudah tidak berstatus pending akan mengembalikan HTTP 409 <code className="font-mono">NOT_PENDING</code>.
      </DocsCallout>
    </div>
  );
};
