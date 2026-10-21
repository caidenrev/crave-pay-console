import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface PrevNextItem {
  slug: string;
  title: string;
}

export interface DocsPrevNextProps {
  prev?: PrevNextItem | null;
  next?: PrevNextItem | null;
}

export const DocsPrevNext: React.FC<DocsPrevNextProps> = ({ prev, next }) => {
  if (!prev && !next) return null;

  return (
    <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prev ? (
        <Link
          to={`/dokumentasi/${prev.slug}`}
          className="rounded-2xl border border-[#E2E8F0] hover:border-[#2D3FE7] p-5 transition-all group bg-white shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#64748B] group-hover:text-[#2D3FE7] transition-colors mb-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Sebelumnya</span>
          </div>
          <div className="text-[15px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors">
            {prev.title}
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next && (
        <Link
          to={`/dokumentasi/${next.slug}`}
          className="rounded-2xl border border-[#E2E8F0] hover:border-[#2D3FE7] p-5 transition-all group bg-white shadow-sm flex flex-col justify-between items-end text-right sm:col-start-2"
        >
          <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#64748B] group-hover:text-[#2D3FE7] transition-colors mb-1.5">
            <span>Berikutnya</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
          <div className="text-[15px] font-bold text-[#0F172A] group-hover:text-[#2D3FE7] transition-colors">
            {next.title}
          </div>
        </Link>
      )}
    </div>
  );
};
