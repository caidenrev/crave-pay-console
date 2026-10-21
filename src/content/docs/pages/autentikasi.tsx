import { DocsHeading } from "../../../components/docs/DocsHeading";
import { DocsCallout } from "../../../components/docs/DocsCallout";
import { DocsCodeTabs } from "../../../components/docs/DocsCodeTabs";
import { GATEWAY_API } from "../../integration";

export const AutentikasiDoc = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="text-[30px] sm:text-[38px] font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.2]">
          Autentikasi & Pengelolaan Kunci
        </h1>
        <p className="text-[16px] sm:text-[17px] text-[#475569] leading-relaxed">
          Setiap permintaan ke API Crave Pay harus diautentikasi menggunakan secret key melalui HTTP header Authorization standar.
        </p>
      </div>

      <DocsHeading id="header-otorisasi" level={2}>
        Header Autentikasi
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Kirimkan secret key aplikasimu menggunakan skema Bearer Token pada header permintaan:
      </p>

      <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-[13px] my-3">
        Authorization: Bearer pgk_xxxxxxxxxxxxxxxxxxxxxxxx
      </div>

      <DocsCallout type="bahaya" title="Jangan Pernah Mengekspos Secret Key">
        Secret key (<code className="font-mono">pgk_...</code> atau <code className="font-mono">pgk_test_...</code>) memiliki akses penuh untuk membuat tagihan dan membaca data transaksimu. <strong>Jangan pernah</strong> memasukkan secret key ke file JavaScript frontend, aplikasi Android/iOS, atau repository git publik. Simpan selalu di environment variable server backend (misal <code className="font-mono">process.env.CRAVEPAY_SECRET_KEY</code>).
      </DocsCallout>

      <DocsHeading id="format-dan-prefix-kunci" level={2}>
        Format & Prefix Kunci
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Crave Pay membedakan lingkungan (live vs test) dan peruntukan (server vs client) melalui awalan kunci:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-[14px] text-[#475569]">
        <li>
          <code className="font-mono font-bold text-[#2D3FE7]">pgk_</code>: <strong>Secret Key Live</strong>. Dipakai di backend server produksi untuk transaksi uang riil.
        </li>
        <li>
          <code className="font-mono font-bold text-[#2D3FE7]">pgk_test_</code>: <strong>Secret Key Test</strong>. Dipakai di backend server development untuk simulasi tanpa uang sungguhan.
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">pgk_pub_</code>: <strong>Client Key Live</strong>. Kunci publik untuk frontend web produksi (misal di atribut <code className="font-mono">data-client-key</code> script popup).
        </li>
        <li>
          <code className="font-mono font-bold text-[#16325B]">pgk_pub_test_</code>: <strong>Client Key Test</strong>. Kunci publik untuk frontend web pengujian.
        </li>
      </ul>

      <DocsHeading id="contoh-implementasi" level={2}>
        Contoh Pengiriman Header
      </DocsHeading>

      <DocsCodeTabs
        tabs={[
          {
            label: "cURL",
            language: "bash",
            code: `curl -X GET "${GATEWAY_API}/merchant" \\
  -H "Authorization: Bearer pgk_live_xxxxxxxxxxxxxxxxxxxxxxxx"`,
          },
          {
            label: "Node.js",
            language: "javascript",
            code: `const res = await fetch("${GATEWAY_API}/merchant", {
  headers: {
    "Authorization": \`Bearer \${process.env.CRAVEPAY_SECRET_KEY}\`
  }
});
const data = await res.json();`,
          },
          {
            label: "PHP",
            language: "php",
            code: `<?php
$ch = curl_init("${GATEWAY_API}/merchant");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer " . getenv("CRAVEPAY_SECRET_KEY")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
?>`,
          },
        ]}
      />

      <DocsHeading id="rotasi-kunci" level={2}>
        Rotasi API Key
      </DocsHeading>
      <p className="text-[14.5px] text-[#475569] leading-relaxed">
        Jika secret key aplikasimu tidak sengaja terungkap atau kamu ingin melakukan rotasi berkala demi kepatuhan keamanan, kamu dapat membuat kunci baru dari dashboard console di menu <strong>Aplikasi → Kelola Kunci</strong>.
      </p>
      <DocsCallout type="peringatan" title="Pencabutan Kunci Seketika">
        Saat kamu melakukan rotasi, kunci lama akan langsung dinonaktifkan seketika. Pastikan kamu segera memperbarui nilai secret key di server aplikasimu agar proses transaksi tidak terganggu.
      </DocsCallout>
    </div>
  );
};
