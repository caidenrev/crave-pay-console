import React, { useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, X, BookOpen } from "lucide-react";
import { DocCategoryGroup } from "../../content/docs/types";

export interface DocsSidebarProps {
  groups: DocCategoryGroup[];
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  className?: string;
}

export const DocsSidebar: React.FC<DocsSidebarProps> = ({
  groups,
  mobileOpen = false,
  onCloseMobile,
  className = "",
}) => {
  const [search, setSearch] = useState("");
  const location = useLocation();

  const currentSlug = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean);
    if (parts[0] === "dokumentasi") {
      return parts[1] || "pengenalan";
    }
    return "pengenalan";
  }, [location.pathname]);

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return groups;

    return groups
      .map((grp) => ({
        ...grp,
        items: grp.items.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.slug.toLowerCase().includes(q)
        ),
      }))
      .filter((grp) => grp.items.length > 0);
  }, [groups, search]);

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari dokumentasi..."
          aria-label="Cari dokumentasi"
          className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-[#2D3FE7] focus:bg-white rounded-xl pl-9.5 pr-8 py-2 text-[13px] text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-all shadow-inner"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Hapus pencarian"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-7 pb-8 text-[13px]">
        {filteredGroups.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-[12.5px]">
            Tidak ada dokumen yang cocok dengan "{search}".
          </div>
        ) : (
          filteredGroups.map((group) => (
            <div key={group.category} className="space-y-1.5">
              <div className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between mb-2">
                <span>{group.category}</span>
                <span className="text-[10px] text-slate-300 font-mono">({group.items.length})</span>
              </div>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = currentSlug === item.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={`/dokumentasi/${item.slug}`}
                        onClick={onCloseMobile}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl transition-all font-medium ${
                          isActive
                            ? "bg-[#EEF2FF] text-[#2D3FE7] font-bold shadow-xs"
                            : "text-[#334155] hover:text-[#0F172A] hover:bg-slate-50"
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2D3FE7] shrink-0" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block w-[260px] shrink-0 sticky top-24 self-start max-h-[calc(100vh-120px)] ${className}`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[110] lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />

          {/* Drawer container */}
          <div className="fixed inset-y-0 left-0 w-[300px] sm:w-[340px] bg-white shadow-2xl p-6 z-10 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#2D3FE7]" />
                <span className="font-bold text-[16px] text-[#0F172A]">Menu Dokumentasi</span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                aria-label="Tutup menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
          </div>
        </div>
      )}
    </>
  );
};
