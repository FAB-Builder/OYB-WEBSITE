"use client";

import ToolIframe from "@/components/ToolIframe";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";
// Firebase Hosting on cs.fabbuilder.com redirects this to cs-app-form-builder-fe.web.app.
// Use the final origin, not the cs.fabbuilder.com redirect: iframe `allow` grants (clipboard) apply only to the src origin.
const FORM_BUILDER_FE_BASE_URL =
  process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://cs-app-form-builder-fe.web.app";

type FormBuilderToolFrameProps = {
  page?: "forms" | "qr-forms" | "booking-forms";
  module: "leadForms" | "qrLoyalty" | "bookingForms";
};

export default function FormBuilderToolFrame({ page = "forms", module: appModule }: FormBuilderToolFrameProps) {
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
      params.set("module", appModule);

      setIframeSrc(`${FORM_BUILDER_FE_BASE_URL}/tenant/${encodeURIComponent(tenantId)}/${page}?${params}`);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [page, appModule]);

  return <ToolIframe src={iframeSrc} />;
}
