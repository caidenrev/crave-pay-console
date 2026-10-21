import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../../content/landing";
import { CraveLogo } from "./CraveLogo";
import { TileGridBackground } from "./TileGridBackground";

const NewsletterForm: React.FC = () => {
  const [emailInput, setEmailInput] = useState<string>("");
  const [newsletterNote, setNewsletterNote] = useState<string | null>(null);
  return (
    <div className="lg:col-span-5">
      <h4 className="text-[16px] font-semibold text-white">Dapatkan Kabar Fitur Terbaru</h4>
      <p className="text-[12px] text-blue-100/65 leading-[1.6] mt-2 max-w-[360px]">
        Webhook, link bayar, dan paket berlangganan sedang disiapkan. Tinggalkan email untuk dikabari.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (emailInput.trim()) {
            setNewsletterNote("Daftar kabar belum dibuka. Sementara, tulis ke support@craveservices.my.id.");
            setEmailInput("");
          }
        }}
        className="mt-5 flex items-center gap-2.5 max-w-[390px]"
      >
        <input
          id="newsletter-email"
          type="email"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          placeholder="Masukkan email"
          aria-label="Email"
          className="flex-1 min-w-0 bg-white/10 border border-white/15 rounded-full px-5 py-2.5 text-[12.5px] text-white placeholder:text-blue-100/50 focus:outline-none focus:border-[#8EC5FF]"
        />
        <button
          type="submit"
          className="bg-[#8EC5FF] hover:bg-[#7AB8FF] text-[#0F172A] font-semibold text-[12.5px] px-6 py-2.5 rounded-full shadow-[0_6px_18px_rgba(110,170,255,0.4)] transition-all shrink-0"
        >
          Kabari Saya
        </button>
      </form>
      {newsletterNote && (
        <p className="mt-3 text-[12px] text-blue-100/80" role="status">
          {newsletterNote}
        </p>
      )}
    </div>
  );
};

const FooterLinks: React.FC = () => (
  <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
    <div>
      <h5 className="text-[13px] font-semibold text-white mb-3.5">Halaman</h5>
      <ul className="space-y-2.5 text-[12px] text-blue-100/65">
        {navItems.map((n) => (
          <li key={n.label}>
            <Link to={n.to} className="hover:text-white transition">
              {n.label}
            </Link>
          </li>
        ))}
        <li>
          <Link to="/#faq" className="hover:text-white transition">
            FAQ
          </Link>
        </li>
        <li>
          <Link to="/dashboard" className="hover:text-white transition">
            Dashboard
          </Link>
        </li>
      </ul>
    </div>
    <div>
      <h5 className="text-[13px] font-semibold text-white mb-3.5">Produk</h5>
      <p className="text-[12px] text-blue-100/65 leading-[1.6]">
        Bagian dari Crave Services,
        <br />
        bersama Crave POS
        <br />
        dan Crave Event.
      </p>
    </div>
    <div>
      <h5 className="text-[13px] font-semibold text-white mb-3.5">Kontak</h5>
      <ul className="space-y-2 text-[12px] text-blue-100/65">
        <li>support@craveservices.my.id</li>
        <li>craveservices.my.id</li>
      </ul>
    </div>
  </div>
);

export const LandingFooter: React.FC = () => (
  <footer className="relative bg-[#16325B] text-white pt-20 pb-10 overflow-hidden">
    <TileGridBackground variant="dark" rows={6} cols={14} />

    <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-10">
      <div className="flex flex-col items-center text-center pb-14 border-b border-white/10">
        <CraveLogo variant="light" />
        <p className="text-[12.5px] text-blue-100/70 max-w-[320px] leading-[1.6] mt-3">
          QRIS nominal pas dengan konfirmasi otomatis, untuk toko dan aplikasi di Indonesia.
        </p>
        <div className="flex items-center gap-3 mt-5">
          {["X", "IG", "In", "YT"].map((soc) => (
            <a
              key={soc}
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label={soc}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#8EC5FF] hover:text-[#0F172A] border border-white/10 flex items-center justify-center text-[11px] font-semibold transition-colors"
            >
              {soc}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-white/10">
        <NewsletterForm />
        <FooterLinks />
      </div>

      <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-blue-100/55">
        <div>© {new Date().getFullYear()} Crave Services. Hak cipta dilindungi.</div>
        <div className="flex items-center gap-6">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition">
            Kebijakan Privasi
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition">
            Syarat & Ketentuan
          </a>
        </div>
      </div>
    </div>
  </footer>
);
