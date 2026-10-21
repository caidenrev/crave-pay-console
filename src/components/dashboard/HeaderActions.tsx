import { Bell, Settings, X } from "lucide-react";
import type { DashboardState } from "./useDashboard";

const pillBtn = "flex items-center gap-2 text-[13px] font-semibold text-[#1E293B] hover:text-[#2D3FE7] transition-colors cursor-pointer";

/** Pil Pemberitahuan & Pengaturan di atas kolom tengah, plus popover pemberitahuan. */
export function HeaderActions({ d }: { d: DashboardState }) {
  const { notifications } = d;
  return (
    <div className="flex justify-end relative">
      <div className="bg-white rounded-[20px] px-6 py-4 flex items-center gap-7 card-shadow w-auto max-lg:w-full min-[1400px]:w-[270px] justify-center">
        <button onClick={() => d.setIsNotifOpen((v) => !v)} aria-expanded={d.isNotifOpen} aria-label="Pemberitahuan" title="Pemberitahuan" className={pillBtn}>
          <span className="relative flex items-center justify-center">
            <Bell className="w-4 h-4 fill-[#64748B] text-[#64748B]" />
            {notifications.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#EF4444] border border-white" />}
          </span>
          {/* label disembunyikan di desktop sempit supaya tidak tertutup bar atas */}
          <span className="hidden max-lg:inline min-[1400px]:inline">Pemberitahuan</span>
        </button>

        <button onClick={() => d.setIsSettingsOpen(true)} aria-label="Pengaturan" title="Pengaturan" className={pillBtn}>
          <Settings className="w-4 h-4 text-[#64748B] stroke-[2.2]" />
          <span className="hidden max-lg:inline min-[1400px]:inline">Pengaturan</span>
        </button>
      </div>

      {d.isNotifOpen && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-full lg:w-[340px] bg-white rounded-[20px] p-4 card-shadow border border-[#E2E8F0] animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-bold">Pemberitahuan</span>
            <button onClick={() => d.setIsNotifOpen(false)} aria-label="Tutup" className="text-[#64748B] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          {notifications.length === 0 ? (
            <p className="text-[12px] text-[#64748B] py-3">Tidak ada yang perlu ditindaklanjuti.</p>
          ) : (
            <ul className="divide-y divide-dashed divide-[#E2E8F0]">
              {notifications.map((n) => (
                <li key={n.id} className="py-2.5 flex items-start gap-2 text-[12.5px] text-[#334155]">
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.tone === "bad" ? "bg-[#EF4444]" : "bg-[#F59E0B]"}`} />
                  {n.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
