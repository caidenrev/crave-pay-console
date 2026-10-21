import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Menu, ChevronRight, BookOpen } from "lucide-react";
import { MarketingLayout } from "../components/marketing/MarketingLayout";
import { DocsSidebar, DocsToc, DocsPrevNext } from "../components/docs";
import { DOC_GROUPS, getDocBySlug, getPrevNextDocs } from "../content/docs";

export default function DocsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const doc = getDocBySlug(slug);
  const { prev, next } = getPrevNextDocs(slug);
  const ContentComponent = doc.component;

  return (
    <MarketingLayout
      title={`${doc.title} — Dokumentasi Developer`}
      description={doc.description}
    >
      {/* Mobile Sticky Bar for Docs Menu */}
      <div className="lg:hidden sticky top-18 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-xs">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="flex items-center gap-2 text-[13px] font-bold text-[#16325B] bg-[#EEF2FF] hover:bg-[#E0E7FF] px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4 text-[#2D3FE7]" />
          <span>Menu Dokumentasi</span>
        </button>

        <span className="text-[12px] font-medium text-slate-500 truncate max-w-[180px]">
          {doc.title}
        </span>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 sm:px-10 py-8 lg:py-12">
        <div className="flex items-start gap-10 lg:gap-12 relative">
          {/* Left Sidebar */}
          <DocsSidebar
            groups={DOC_GROUPS}
            mobileOpen={mobileDrawerOpen}
            onCloseMobile={() => setMobileDrawerOpen(false)}
          />

          {/* Center Main Content */}
          <main className="flex-1 min-w-0 pb-16">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-slate-400 font-medium mb-6">
              <Link to="/dokumentasi" className="hover:text-[#2D3FE7] transition-colors flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Dokumentasi</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-slate-500">{doc.category}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-[#0F172A] font-bold">{doc.title}</span>
            </nav>

            {/* Doc Body */}
            <article className="prose prose-slate max-w-none">
              <ContentComponent />
            </article>

            {/* Prev / Next Pagination */}
            <DocsPrevNext prev={prev} next={next} />
          </main>

          {/* Right Table of Contents */}
          <DocsToc headings={doc.headings} />
        </div>
      </div>
    </MarketingLayout>
  );
}
