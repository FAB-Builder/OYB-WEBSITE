const SESSION_KEYS = ["jwt", "profile", "selectedTenant", "tenantId"];

export function getStoredJwt(): string | null {
  const jwt = window.localStorage.getItem("jwt")?.trim();
  return jwt ? jwt : null;
}

export function getAppHomePath(): string | null {
  if (!getStoredJwt()) return null;
  return window.localStorage.getItem("selectedTenant") ? "/tools" : "/workspaces";
}

export function getSignInPath(): string {
  const locale = window.localStorage.getItem("preferredLocale") === "sv" ? "sv" : "en";
  return `/${locale}/auth/signin`;
}

export function clearSession() {
  SESSION_KEYS.forEach((key) => window.localStorage.removeItem(key));
}
