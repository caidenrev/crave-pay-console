import type { DashboardState } from "../useDashboard";
import { ComingSoonModal, InvoiceDetailModal, MerchantDetailModal, SettingsModal } from "./DetailModals";

/**
 * Modal dashboard yang tampil sesuai state di useDashboard.
 * Form kelola (FormModals: hubungkan merchant, buat/ganti key, tagihan uji)
 * belum dipasang di sini karena backend-nya menyusul (tahap D4/D5); aksinya
 * membuka ComingSoonModal.
 */
export function DashboardModals({ d }: { d: DashboardState }) {
  const { selectedMerchant, selectedInvoice } = d;
  return (
    <>
      {selectedMerchant && (
        <MerchantDetailModal
          merchant={selectedMerchant}
          volume={d.merchantVolume(selectedMerchant.id)}
          appNames={d.apps.filter((a) => a.merchantId === selectedMerchant.id).map((a) => a.name)}
          onClose={() => d.setSelectedMerchant(null)}
          onRelogin={() => {
            d.setSelectedMerchant(null);
            d.openConnect();
          }}
        />
      )}

      {selectedInvoice && (
        <InvoiceDetailModal
          invoice={selectedInvoice}
          appName={d.appName(selectedInvoice.appId)}
          merchantName={d.merchantName(selectedInvoice.merchantId)}
          onClose={() => d.setSelectedInvoice(null)}
          onSimulatePay={() => d.simulatePay(selectedInvoice)}
        />
      )}

      {d.isSettingsOpen && <SettingsModal org={d.org} user={d.user} onClose={() => d.setIsSettingsOpen(false)} />}

      {d.comingSoon && <ComingSoonModal feature={d.comingSoon} onClose={() => d.setComingSoon(null)} />}
    </>
  );
}
