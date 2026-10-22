import type { DashboardState } from "../useDashboard";
import { ComingSoonModal, InvoiceDetailModal, MerchantDetailModal, RevealKeyModal, WebhookSecretModal } from "./DetailModals";
import { SettingsModal } from "./SettingsModal";
import { createOrg, rememberOrg } from "../../../lib/consoleApi";
import {
  ApproveAccessModal,
  CreateOrgModal,
  ConnectMerchantModal,
  CreateAppModal,
  EditAppModal,
  InviteMemberModal,
  KeyActionModal,
  MemberActionModal,
  MerchantActionModal,
  RejectAccessModal,
  StaticQrisModal,
  TestInvoiceModal,
} from "./FormModals";
import { WebhookLogModal } from "./WebhookLogModal";

/** Modal dashboard yang tampil sesuai state di useDashboard. Form kelola memanggil gateway. */
export function DashboardModals({ d }: { d: DashboardState }) {
  const { selectedMerchant, selectedInvoice, revealedKey, editingApp, pendingKeyAction, staticQrisFor, webhookSecret } = d;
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
          onSetQris={d.canManageMerchants ? () => d.setStaticQrisFor(selectedMerchant) : undefined}
        />
      )}

      {d.pendingMerchantAction && (
        <MerchantActionModal
          kind={d.pendingMerchantAction.kind}
          merchant={d.pendingMerchantAction.merchant}
          appCount={d.appsOf(d.pendingMerchantAction.merchant.id).length}
          onClose={() => d.setPendingMerchantAction(null)}
          onConfirm={d.confirmMerchantAction}
        />
      )}

      {staticQrisFor &&<StaticQrisModal merchant={staticQrisFor} onClose={() => d.setStaticQrisFor(null)} onSave={(q) => d.saveStaticQris(staticQrisFor, q)} />}

      {selectedInvoice && (
        <InvoiceDetailModal
          invoice={selectedInvoice}
          appName={d.appName(selectedInvoice.appId)}
          merchantName={d.merchantName(selectedInvoice.merchantId)}
          onClose={() => d.setSelectedInvoice(null)}
          onSimulate={(status) => d.simulateInvoice(selectedInvoice, status)}
        />
      )}

      {d.isConnectOpen && <ConnectMerchantModal api={d.api} onClose={() => d.setIsConnectOpen(false)} onConnected={d.merchantConnected} />}

      {d.isCreateAppOpen && (
        <CreateAppModal merchants={d.merchants} initialMode={d.createAppMode} onClose={() => d.setIsCreateAppOpen(false)} onCreate={d.createApp} />
      )}

      {d.isTestInvoiceOpen && (
        <TestInvoiceModal
          apps={d.testApps}
          onClose={() => d.setIsTestInvoiceOpen(false)}
          onCreate={d.createTestInvoice}
          onSimulate={d.simulateById}
          onCreateTestApp={() => {
            d.setIsTestInvoiceOpen(false);
            d.openCreateApp("test");
          }}
        />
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

      {editingApp && (
        <EditAppModal
          app={editingApp}
          merchantName={d.merchantName(editingApp.merchantId)}
          onClose={() => d.setEditingApp(null)}
          onSave={(patch) => d.updateApp(editingApp, patch)}
          onTestWebhook={async () => {
            const r = await d.api.testWebhook(editingApp.id);
            return r.success ? `Ping terkirim, server membalas HTTP ${r.status_code}` : `Ping gagal: ${r.error ?? `HTTP ${r.status_code}`}`;
          }}
        />
      )}

      {d.webhookLogApp && (
        <WebhookLogModal
          app={d.webhookLogApp}
          orgId={d.org.id}
          onClose={() => d.setWebhookLogApp(null)}
          onEditApp={() => {
            const app = d.webhookLogApp!;
            d.setWebhookLogApp(null);
            d.setEditingApp(app);
          }}
        />
      )}

      {pendingKeyAction && (
        <KeyActionModal kind={pendingKeyAction.kind} app={pendingKeyAction.app} onClose={() => d.setPendingKeyAction(null)} onConfirm={d.confirmKeyAction} />
      )}

      {webhookSecret && <WebhookSecretModal appName={webhookSecret.app} secret={webhookSecret.secret} onClose={() => d.setWebhookSecret(null)} />}

      {d.access.approving && (
        <ApproveAccessModal request={d.access.approving} onClose={() => d.access.setApproving(null)} onApprove={(name) => d.access.approve(d.access.approving!, name)} />
      )}

      {d.access.rejecting && (
        <RejectAccessModal request={d.access.rejecting} onClose={() => d.access.setRejecting(null)} onReject={() => d.access.reject(d.access.rejecting!)} />
      )}

      {d.team.isInviteOpen && (
        <InviteMemberModal roles={d.team.assignableRoles} onClose={() => d.team.setIsInviteOpen(false)} onInvite={d.team.invite} />
      )}

      {d.team.pendingMember && (
        <MemberActionModal
          kind={d.team.pendingMember.kind}
          member={d.team.pendingMember.member}
          orgName={d.org.name}
          onClose={() => d.team.setPendingMember(null)}
          onConfirm={d.team.confirmMemberAction}
        />
      )}

      {d.isCreateOrgOpen && (
        <CreateOrgModal
          onClose={() => d.setIsCreateOrgOpen(false)}
          onCreate={async (name) => {
            const res = await createOrg(name);
            rememberOrg(res.org.id);
            window.location.reload();
          }}
        />
      )}

      {d.isSettingsOpen && <SettingsModal d={d} onClose={() => d.setIsSettingsOpen(false)} />}

      {d.comingSoon && <ComingSoonModal feature={d.comingSoon} onClose={() => d.setComingSoon(null)} />}
    </>
  );
}
