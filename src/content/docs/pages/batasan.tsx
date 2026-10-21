import { DocsHeading } from "../../../components/docs/DocsHeading";

export const BatasanDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Batasan & Ketentuan Sistem (Limits)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Daftar batasan teknis, batas nilai field, dan kuota yang berlaku pada ekosistem Crave Pay.
        </p>
      </div>

      <DocsHeading id="batasan-transaksi" level={2}>
        Batasan Tagihan & Transaksi
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Parameter</th>
              <th className="py-3 px-4 font-semibold">Batasan</th>
              <th className="py-3 px-4 font-semibold">Keterangan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Nominal Minimum (amount)</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">Rp1</td>
              <td className="py-3 px-4">Nilai integer terkecil yang dapat dibuat.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Nominal Maksimum (amount)</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">Rp100.000.000</td>
              <td className="py-3 px-4">Rp100 juta per transaksi tagihan QRIS.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Panjang order_id</td>
              <td className="py-3 px-4 font-mono font-bold text-[#2D5AA0]">1 – 100 karakter</td>
              <td className="py-3 px-4">String UTF-8 alfanumerik beserta tanda baca standar (-, _, .). Unik per aplikasi.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Masa Berlaku Tagihan</td>
              <td className="py-3 px-4 font-mono font-bold text-[#2D5AA0]">1 – 60 menit</td>
              <td className="py-3 px-4">Bawaan (default) adalah 10 menit jika field expires_in_minutes tidak ditentukan.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Masa Akses Token Checkout</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">Hingga +1 jam</td>
              <td className="py-3 px-4">Halaman bayar dan modal popup tetap dapat menampilkan status akhir hingga 1 jam setelah kedaluwarsa.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="batasan-webhook" level={2}>
        Batasan Webhook
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Aspek</th>
              <th className="py-3 px-4 font-semibold">Batasan</th>
              <th className="py-3 px-4 font-semibold">Catatan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Protokol URL</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">HTTPS Wajib</td>
              <td className="py-3 px-4">HTTP biasa ditolak untuk melindungi transmisi payload.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Panjang URL</td>
              <td className="py-3 px-4 font-mono font-bold">Maks. 500 karakter</td>
              <td className="py-3 px-4">Termasuk skema dan query string jika ada.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Target Domain</td>
              <td className="py-3 px-4 font-bold text-[#16325B]">Publik Saja</td>
              <td className="py-3 px-4">Alamat IP privat (RFC 1918) dan hostname lokal (localhost) ditolak.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-semibold text-[#0F172A]">Batas Waktu Respons (Timeout)</td>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">5 detik</td>
              <td className="py-3 px-4">Server-mu harus merespons HTTP 2xx secepatnya sebelum timeout.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <DocsHeading id="batasan-akun" level={2}>
        Batasan Akun & Organisasi
      </DocsHeading>
      <ul className="list-disc pl-6 space-y-1.5 text-[14px] text-[#475569]">
        <li>Satu akun pengguna dapat memiliki atau menjadi Owner hingga maksimal <strong>10 organisasi</strong>.</li>
        <li>Setiap organisasi dapat memiliki banyak merchant dan aplikasi tanpa batasan jumlah yang ketat.</li>
      </ul>
    </div>
  );
};
