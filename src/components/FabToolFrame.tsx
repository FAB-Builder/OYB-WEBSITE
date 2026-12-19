"use client";

import ToolIframe from "@/components/ToolIframe";
import { getStoredTheme } from "@/lib/theme";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const CS_TOOLS_BASE_URL = "https://cs.fabbuilder.com/tools/";

type FabToolFrameProps = {
  tool: string;
  baseUrl?: string;
};

export default function FabToolFrame({ tool, baseUrl = CS_TOOLS_BASE_URL }: FabToolFrameProps) {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const jwt = window.localStorage.getItem("jwt");
      const tenantId = window.localStorage.getItem("tenantId");
      const theme = getStoredTheme();

      const params = new URLSearchParams({
        authToken: jwt ?? "",
        tid: tenantId ?? "",
        theme,
      });

      searchParams.forEach((value, key) => params.set(key, value));

      setIframeSrc(`${baseUrl}${tool}/?${params.toString()}`);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [tool, baseUrl, searchParams]);

  return <ToolIframe src={iframeSrc} />;
}
