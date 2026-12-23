"use client";

import ToolIframe from "@/components/ToolIframe";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";
// Firebase Hosting on cs.fabbuilder.com redirects this to cs-app-form-builder-fe.web.app.
// Use the final origin, not the cs.fabbuilder.com redirect: iframe `allow` grants (clipboard) apply only to the src origin.
export const FORM_BUILDER_FE_BASE_URL = "https://cs-app-form-builder-fe.web.app";

export default function FormBuilderToolFrame() {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const jwt = window.localStorage.getItem("jwt") ?? "";
      const tenantId = window.localStorage.getItem("tenantId") ?? "";
      // Colour theme is passed through from this page's own URL (?theme=...), as is.
      const colourTheme = new URLSearchParams(window.location.search).get("theme");
      const params = new URLSearchParams({ mode: getStoredTheme() });
      if (colourTheme) params.set("theme", colourTheme);
      params.set("crmTenantId", tenantId);
      params.set("crmJwtToken", jwt);

      setIframeSrc(`${FORM_BUILDER_FE_BASE_URL}/tenant/${encodeURIComponent(tenantId)}/forms?${params}`);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return <ToolIframe src={iframeSrc} />;
}
