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

export function getSelectedWorkspaceName(): string {
  return getWorkspaceName(readSelectedWorkspace());
}
