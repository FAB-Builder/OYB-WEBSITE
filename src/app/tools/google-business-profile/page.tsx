"use client";

import ToolIframe from "@/components/ToolIframe";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";

export default function GBPToolRoute() {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const jwt = window.localStorage.getItem("jwt");
      const tenantId = window.localStorage.getItem("tenantId");
      const theme = getStoredTheme();
      setIframeSrc(
        `https://cs.fabbuilder.com/cs-app/gbp/?tenantId=${tenantId}&theme=polar-green&mode=${theme}&showInApp=true&page=logs&token=${jwt}`,
      );
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <ToolIframe src={iframeSrc} />
  );
}
