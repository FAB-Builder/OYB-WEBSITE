import axios from "axios";
import { getStoredJwt } from "@/lib/authSession";
import { API_HOST } from "@/lib/constants";

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
}

export function getWorkspaceName(tenant: unknown): string {
  const record = asRecord(tenant);
  const tenantRecord = asRecord(record?.tenant);
  const candidates = [asRecord(tenantRecord?.tenant)?.name, tenantRecord?.name, record?.name];
  const name = candidates.find((value) => typeof value === "string" && value.trim());
  return typeof name === "string" ? name : "";
}

export function readSelectedWorkspace(): unknown {
  const stored = window.localStorage.getItem("selectedTenant");
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    window.localStorage.removeItem("selectedTenant");
    window.localStorage.removeItem("tenantId");
    return null;
  }
}

function readSelectedTenantRecord(): Record<string, unknown> | null {
  return asRecord(asRecord(readSelectedWorkspace())?.tenant);
}

// PagePilot links its workspace on the CS tenant after selection, so the saved copy goes stale.
export async function refreshSelectedWorkspace(): Promise<void> {
  const selected = asRecord(readSelectedWorkspace());
  const tenant = asRecord(selected?.tenant);
  const jwt = getStoredJwt();
  if (!selected || !tenant?.id || !jwt) return;

  const { data } = await axios.get<unknown>(`${API_HOST}/api/tenant/${tenant.id}`, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  const fresh = asRecord(data);
  if (!fresh) return;

  window.localStorage.setItem("selectedTenant", JSON.stringify({ ...selected, tenant: { ...tenant, ...fresh } }));
}

export function getSelectedTenantId(): string {
  const id = readSelectedTenantRecord()?.id;
  return typeof id === "string" ? id : "";
}

export function getSelectedPagePilotTenantId(): string {
  const pagepilot = readSelectedTenantRecord()?.pagepilot;
  const id = typeof pagepilot === "string" ? pagepilot : asRecord(pagepilot)?.tenantId;
  return typeof id === "string" ? id : "";
}

export function getSelectedAnalyticsTenantId(): string {
  const analytics = readSelectedTenantRecord()?.analytics;
  const id = typeof analytics === "string" ? analytics : asRecord(analytics)?.tenantId;
  return typeof id === "string" ? id : "";
}

export function getSelectedWorkspaceName(): string {
  return getWorkspaceName(readSelectedWorkspace());
}
