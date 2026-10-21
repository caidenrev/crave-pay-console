import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";

export const KonsepDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Konsep Inti Crave Pay
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Pahami konsep-konsep dasar arsitektur Crave Pay sebelum mulai membangun integrasi produksi.
        </p>
      </div>

      <DocsHeading id="organisasi" level={2}>
        1. Organisasi (Organization)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Organisasi adalah entitas tingkat teratas di console Crave Pay. Setiap pengguna yang permohonan aksesnya disetujui otomatis mendapatkan organisasi mandiri sebagai <strong>Owner</strong>. Satu akun pengguna dapat memiliki hingga maksimal 10 organisasi.
      </p>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Di dalam organisasi, kamu dapat mengundang anggota tim dengan 4 tingkatan peran:
      </p>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li><strong>Owner:</strong> Akses penuh ke seluruh fitur organisasi, termasuk menghapus organisasi dan mentransfer kepemilikan.</li>
        <li><strong>Admin:</strong> Mengelola koneksi merchant, API key, anggota tim, dan pengaturan toko.</li>
        <li><strong>Developer:</strong> Mengakses API key, mengonfigurasi webhook, menguji simulasi, dan melihat log transaksi.</li>
        <li><strong>Viewer:</strong> Hanya memiliki akses baca untuk memantau transaksi dan laporan mutasi.</li>
      </ul>

      <DocsHeading id="merchant-dan-sandbox" level={2}>
        2. Merchant & Merchant Sandbox
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Merchant mewakili toko ShopeePay yang kamu sambungkan ke Crave Pay. Saat ini penyedia merchant yang didukung adalah <strong>ShopeePay</strong> (login Shopee Partner via OTP WhatsApp atau SMS). Merchant live membutuhkan QRIS statis tokomu untuk menghasilkan QR dinamis.
      </p>
      <DocsCallout type="info" title="Sandbox Merchant Otomatis">
        Setiap organisasi memiliki merchant <strong>Sandbox</strong> yang dibuat otomatis oleh sistem. Merchant Sandbox tidak terhubung ke akun perbankan/Shopee sungguhan dan digunakan khusus untuk aplikasi mode test.
      </DocsCallout>

      <DocsHeading id="aplikasi-dan-kunci" level={2}>
        3. Aplikasi & API Keys
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Aplikasi adalah entitas yang menghubungkan sistem backend-mu dengan merchant tertentu di Crave Pay. Setiap aplikasi memiliki:
      </p>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-4 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Jenis Kunci</th>
              <th className="py-3 px-4 font-semibold">Awalan (Prefix)</th>
              <th className="py-3 px-4 font-semibold">Lokasi Penggunaan</th>
              <th className="py-3 px-4 font-semibold">Karakteristik</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Secret Key Live</td>
              <td className="py-3 px-4 font-mono font-bold text-[#2D5AA0]">pgk_</td>
              <td className="py-3 px-4">Server backend saja</td>
              <td className="py-3 px-4">Hanya ditampilkan sekali saat dibuat; gateway hanya simpan hash.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Secret Key Test</td>
              <td className="py-3 px-4 font-mono font-bold text-[#2D5AA0]">pgk_test_</td>
              <td className="py-3 px-4">Server backend saja</td>
              <td className="py-3 px-4">Untuk mode test & simulasi tagihan lunas.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Client Key Live</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">pgk_pub_</td>
              <td className="py-3 px-4">Frontend / Browser</td>
              <td className="py-3 px-4">Publik, dipakai untuk menginisialisasi popup checkout.js.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Client Key Test</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">pgk_pub_test_</td>
              <td className="py-3 px-4">Frontend / Browser</td>
              <td className="py-3 px-4">Publik untuk pengujian checkout frontend.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="token-checkout" level={2}>
        4. Token Checkout (ctk_...)
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Saat server-mu membuat tagihan via <code className="font-mono text-[12.5px] bg-slate-100 px-1 py-0.5 rounded">POST /invoices</code>, Crave Pay mengembalikan sebuah token checkout dengan awalan <code className="font-mono text-[12.5px] text-[#2D5AA0]">ctk_...</code>. Token ini aman dikirim ke browser pelanggan untuk membuka popup modal atau halaman bayar. Token tetap dapat diakses hingga 1 jam setelah tagihan kedaluwarsa untuk menampilkan status akhir.
      </p>

      <DocsHeading id="tagihan-dan-status" level={2}>
        5. Tagihan (Invoice) & Status
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Tagihan memiliki tiga kemungkinan status:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <span className="font-mono font-bold text-[#475569] bg-[#F1F4FA] px-1.5 py-0.5 rounded">pending</span>: Tagihan aktif menunggu pembayaran pelanggan. Memiliki masa berlaku 1–60 menit (bawaan 10 menit).
        </li>
        <li>
          <span className="font-mono font-bold text-[#16325B] bg-[#EAF3FF] px-1.5 py-0.5 rounded">paid</span>: Mutasi ShopeePay berhasil dicocokkan. Membawa informasi <code className="font-mono text-[12px]">paid_at</code>, <code className="font-mono text-[12px]">transaction_id</code>, dan <code className="font-mono text-[12px]">payment_type</code>.
        </li>
        <li>
          <span className="font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">expired</span>: Batas waktu tagihan habis tanpa ada mutasi yang masuk. QR code tidak lagi valid.
        </li>
      </ul>

      <DocsHeading id="webhook-dan-event" level={2}>
        6. Webhook
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Webhook adalah mekanisme pengiriman pemberitahuan otomatis berbasis HTTP POST dari Crave Pay ke server tokomu. Setiap kali status tagihan berubah menjadi <code className="font-mono text-[12.5px]">paid</code> atau <code className="font-mono text-[12.5px]">expired</code>, Crave Pay mengirimkan event terenkripsi dengan signature HMAC-SHA256 untuk memproses pesanan di database-mu.
      </p>
    </div>
  );
};
