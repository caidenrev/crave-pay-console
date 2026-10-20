import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";
import { ChevronDown } from "lucide-react";
import { OwnerAvatar } from "../art";
import { organization } from "../../lib/data";
import type { DashboardState } from "./useDashboard";

/** Tombol profil pemilik di kolom kanan dengan menu tarik-turun. */
export function ProfileMenu({ d }: { d: DashboardState }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const email = user?.email ?? organization.owner.email;
  const displayName = (user?.user_metadata?.full_name as string | undefined) || email.split("@")[0]!;
  return (
    <div className="relative">
      <button
        onClick={() => d.setIsProfileOpen((v) => !v)}
        aria-expanded={d.isProfileOpen}
        className="w-full bg-white rounded-[20px] px-4 py-2.5 flex items-center justify-between card-shadow cursor-pointer hover:bg-[#FAFBFD] transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <OwnerAvatar />
          <div className="min-w-0">
            <div className="text-[13.5px] font-bold text-[#0F172A] leading-tight truncate">{displayName}</div>
            <div className="text-[11.5px] font-medium text-[#64748B] mt-0.5 truncate">{email}</div>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-[#64748B] mr-1 stroke-[2] flex-shrink-0" />
      </button>
      {d.isProfileOpen && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-30 w-full bg-white rounded-[16px] p-2 card-shadow border border-[#E2E8F0] animate-fade-in">
          <div className="px-3 py-2 text-[11.5px] text-[#64748B]">
            Organisasi: <b className="text-[#0F172A]">{organization.name}</b>
          </div>
          <button
            className="w-full text-left px-3 py-2 rounded-[10px] text-[12.5px] font-semibold hover:bg-[#F3F6FA] cursor-pointer"
            onClick={() => {
              d.setIsProfileOpen(false);
              d.setIsSettingsOpen(true);
            }}
          >
            Pengaturan & tim
          </button>
          <button
            className="w-full text-left px-3 py-2 rounded-[10px] text-[12.5px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
            onClick={async () => {
              await signOut();
              navigate("/masuk", { replace: true });
            }}
          >
            Keluar
          </button>
        </div>
      )}
    </div>
  );
}
