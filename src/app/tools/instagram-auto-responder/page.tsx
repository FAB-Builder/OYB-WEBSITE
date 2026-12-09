"use client";

import ToolIframe from "@/components/ToolIframe";
import { useEffect, useState } from "react";

export default function InstaToolRoute() {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const jwt = window.localStorage.getItem("jwt");
      const tenantId = window.localStorage.getItem("tenantId");
      const theme = window.localStorage.getItem("theme");
      setIframeSrc(
        `https://cs.fabbuilder.com/cs-app/instagram/?tenantId=${tenantId}&theme=${theme || 'dark'}&mode=light&showInApp=true&token=${jwt}`,
      );
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <ToolIframe src={iframeSrc} />
  );
}
