import type { Merchant } from "../../../lib/data";
import type { DashboardState } from "../useDashboard";
import { InvoiceDetailModal, MerchantDetailModal, RevealKeyModal, SettingsModal } from "./DetailModals";
import { ConnectMerchantModal, CreateAppModal, EditAppModal, KeyActionModal, TestInvoiceModal } from "./FormModals";

const DEMO_AVATARS: Merchant["avatarType"][] = ["sophie", "sam", "alex", "maya"];

/** Semua modal dashboard; masing-masing tampil sesuai state di useDashboard. */
export function DashboardModals({ d }: { d: DashboardState }) {
  const { selectedMerchant, selectedInvoice, revealedKey } = d;
  return (
    <>
      {selectedMerchant && (
        <MerchantDetailModal
          merchant={selectedMerchant}
          volume={d.merchantVolume(selectedMerchant.id)}
          onClose={() => d.setSelectedMerchant(null)}
          onRelogin={() => {
            d.setSelectedMerchant(null);
            d.setIsConnectOpen(true);
          }}
        />
      )}

      {d.isConnectOpen && (
        <ConnectMerchantModal
          onClose={() => d.setIsConnectOpen(false)}
          onConnected={d.connectMerchant}
          avatarFor={(n) => DEMO_AVATARS[n % 4]!}
          count={d.merchants.length}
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

      {d.isTestInvoiceOpen && (
        <TestInvoiceModal apps={d.apps.filter((a) => a.mode === "test")} onClose={() => d.setIsTestInvoiceOpen(false)} onCreate={d.createTestInvoice} />
      )}

      {d.isCreateAppOpen && (
        <CreateAppModal merchants={d.merchants.filter((m) => m.status === "connected")} onClose={() => d.setIsCreateAppOpen(false)} onCreate={d.createApp} />
      )}

      {revealedKey && (
        <RevealKeyModal
          appName={revealedKey.app.name}
          apiKey={revealedKey.key}
          clientKey={revealedKey.app.clientKey}
          rolled={revealedKey.rolled}
          onClose={() => d.setRevealedKey(null)}
        />
      )}

      {d.editingApp && (
        <EditAppModal
          app={d.editingApp}
          merchantName={d.merchantName(d.editingApp.merchantId)}
          onClose={() => d.setEditingApp(null)}
          onSave={(patch) => d.updateApp(d.editingApp!.id, patch)}
        />
      )}

      {d.pendingKeyAction && (
        <KeyActionModal
          kind={d.pendingKeyAction.kind}
          app={d.pendingKeyAction.app}
          onClose={() => d.setPendingKeyAction(null)}
          onConfirm={d.confirmKeyAction}
        />
      )}

      {d.isSettingsOpen && <SettingsModal onClose={() => d.setIsSettingsOpen(false)} />}
    </>
  );
}
