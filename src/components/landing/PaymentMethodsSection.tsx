import React from "react";
import { paymentBrands } from "../../content/landing";
import { WalletLogo } from "../brands";

export const PaymentMethodsSection: React.FC = () => (
  <section className="bg-white pt-16 pb-10">
    <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
      <p className="text-center text-[12px] font-medium text-[#8A93A6] tracking-wide mb-6">
        Pelanggan bisa membayar dari aplikasi apa pun yang mendukung QRIS
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {paymentBrands.map((b) => (
          <div
            key={b.id}
            className={`h-[74px] rounded-2xl bg-white border border-gray-100 shadow-[0_6px_24px_rgba(0,0,0,0.03)] flex items-center justify-center px-6 hover:border-gray-200 transition ${
              "wide" in b && b.wide ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <WalletLogo id={b.id} className={b.h} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
