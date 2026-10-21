import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCodeBlock } from "../../../components/docs/DocsCodeTabs";

export const KodeErrorDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Format & Kode Error (Error Codes)
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Semua respons error dari Crave Pay mengembalikan format JSON standar dengan pesan yang jelas dan kode status HTTP yang sesuai.
        </p>
      </div>

      <DocsHeading id="format-respons-error" level={2}>
        Format Umum Respons Error
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Bila permintaan gagal diproses, gateway mengembalikan objek JSON dengan struktur seragam:
      </p>
      <DocsCodeBlock
        language="json"
        code={`{
  "success": false,
  "code": "KODE_ERROR",
  "error": "Pesan deskripsi error dalam bahasa Indonesia yang ramah."
}`}
      />

      <DocsHeading id="tabel-kode-error" level={2}>
        Daftar Lengkap Kode Error
      </DocsHeading>
      <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] my-3 shadow-sm">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#64748B]">
            <tr>
              <th className="py-3 px-4 font-semibold">Kode Error</th>
              <th className="py-3 px-4 font-semibold">HTTP Status</th>
              <th className="py-3 px-4 font-semibold">Penyebab Masalah</th>
              <th className="py-3 px-4 font-semibold">Solusi Penanganan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">UNAUTHORIZED</td>
              <td className="py-3 px-4 font-mono font-bold">401</td>
              <td className="py-3 px-4">Header Authorization kosong, salah, atau format secret key tidak valid.</td>
              <td className="py-3 px-4">Pastikan menyertakan <code className="font-mono text-[11.5px]">Bearer pgk_...</code> yang masih aktif dari console.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">INVALID_JSON</td>
              <td className="py-3 px-4 font-mono font-bold">400</td>
              <td className="py-3 px-4">Body permintaan bukan format JSON yang valid.</td>
              <td className="py-3 px-4">Periksa sintaks JSON dan pastikan header <code className="font-mono text-[11.5px]">Content-Type: application/json</code> disertakan.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">INVALID</td>
              <td className="py-3 px-4 font-mono font-bold">400</td>
              <td className="py-3 px-4">Validasi field gagal (misal order_id kosong, nominal di luar batas 1–100 juta).</td>
              <td className="py-3 px-4">Periksa field request agar memenuhi aturan tipe data dan rentang nominal.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">ORDER_EXISTS</td>
              <td className="py-3 px-4 font-mono font-bold">409</td>
              <td className="py-3 px-4">order_id yang sama sudah pernah dibuat dengan nominal yang berbeda.</td>
              <td className="py-3 px-4">Gunakan order_id baru untuk tagihan baru, atau gunakan nominal yang sama untuk memanggil tagihan lama.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">NOT_FOUND</td>
              <td className="py-3 px-4 font-mono font-bold">404</td>
              <td className="py-3 px-4">ID tagihan tidak ditemukan atau bukan milik aplikasi pengirim.</td>
              <td className="py-3 px-4">Pastikan ID tagihan (inv_...) benar dan dipanggil dengan API key aplikasi pemiliknya.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">MERCHANT_DISCONNECTED</td>
              <td className="py-3 px-4 font-mono font-bold">503</td>
              <td className="py-3 px-4">Akun ShopeePay merchant tokomu terputus atau sesi OTP habis.</td>
              <td className="py-3 px-4">Buka menu Merchant di console dan lakukan login ulang menggunakan OTP Shopee Partner.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">QRIS_NOT_SET</td>
              <td className="py-3 px-4 font-mono font-bold">503</td>
              <td className="py-3 px-4">Merchant tokomu belum mengatur teks/gambar QRIS statis.</td>
              <td className="py-3 px-4">Atur QRIS statis toko di menu Merchant console agar gateway bisa membuat QR dinamis.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">LIVE_MODE</td>
              <td className="py-3 px-4 font-mono font-bold">403</td>
              <td className="py-3 px-4">Endpoint /simulate dipanggil menggunakan secret key live (pgk_).</td>
              <td className="py-3 px-4">Endpoint simulasi hanya untuk pengujian mode test dengan key test (pgk_test_).</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">NOT_PENDING</td>
              <td className="py-3 px-4 font-mono font-bold">409</td>
              <td className="py-3 px-4">Simulasi gagal karena tagihan sudah berstatus paid atau expired.</td>
              <td className="py-3 px-4">Simulasi pelunasan hanya bisa dilakukan pada tagihan yang masih berstatus pending.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">QRIS_ERROR</td>
              <td className="py-3 px-4 font-mono font-bold">500</td>
              <td className="py-3 px-4">Terjadi kegagalan saat menyusun payload QRIS dinamis.</td>
              <td className="py-3 px-4">Periksa kembali apakah QRIS statis toko di console valid sesuai standar Bank Indonesia.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-mono font-bold text-[#16325B]">STORE_ERROR</td>
              <td className="py-3 px-4 font-mono font-bold">500</td>
              <td className="py-3 px-4">Gangguan penyimpanan sementara pada gateway database.</td>
              <td className="py-3 px-4">Lakukan pengiriman ulang request (retry) dengan backoff beberapa detik.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
