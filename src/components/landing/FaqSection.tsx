import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { leftFaqs, rightFaqs, type Faq } from "../../content/landing";

const FaqItem: React.FC<{ faq: Faq; isOpen: boolean; onToggle: () => void }> = ({ faq, isOpen, onToggle }) => (
  <div
    className={`rounded-2xl border transition-all duration-200 ${
      isOpen ? "bg-white border-gray-200 shadow-[0_8px_28px_rgba(0,0,0,0.04)]" : "bg-[#FAFBFE] border-gray-100 hover:border-gray-200"
    }`}
  >
    <button onClick={onToggle} aria-expanded={isOpen} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4">
      <span className="text-[14px] font-semibold text-[#0F172A]">{faq.question}</span>
      <span className="w-6 h-6 rounded-full flex items-center justify-center text-[#16325B] shrink-0">
        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      </span>
    </button>
    {isOpen && <div className="px-6 pb-5 text-[12.5px] text-[#667085] leading-[1.6]">{faq.answer}</div>}
  </div>
);

export const FaqSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<string>("left-1");
  return (
    <section id="faq" className="bg-white py-24">
      <div className="max-w-[1060px] mx-auto px-6 sm:px-10">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[12px] font-medium text-[#8A93A6]">FAQ</span>
          <h2 className="text-[30px] sm:text-[36px] font-semibold text-[#0F172A] tracking-[-0.025em] mt-1">Yang Sering Ditanyakan</h2>
          <p className="text-[13px] text-[#667085] mt-2">Belum ketemu jawabannya? Tulis ke support@craveservices.my.id.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {[leftFaqs, rightFaqs].map((col, ci) => (
            <div className="space-y-3.5" key={ci}>
              {col.map((faq) => {
                const isOpen = openFaqIndex === faq.id;
                return <FaqItem key={faq.id} faq={faq} isOpen={isOpen} onToggle={() => setOpenFaqIndex(isOpen ? "" : faq.id)} />;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
