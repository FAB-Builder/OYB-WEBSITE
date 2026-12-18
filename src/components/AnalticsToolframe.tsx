"use client";

import ToolIframe from "@/components/ToolIframe";
import { getSelectedAnalyticsTenantId } from "@/lib/selectedWorkspace";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";

export const ANALYTICS_TOOLS_BASE_URL = "https://analytics.fabbuilder.com/tools/";

type AnalyticsToolFrame = {
    tool: string;
    baseUrl?: string;
};

export default function AnalyticsToolFrame({ tool, baseUrl = ANALYTICS_TOOLS_BASE_URL }: AnalyticsToolFrame) {
    const [iframeSrc, setIframeSrc] = useState<string | null>(null);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            const jwt = window.localStorage.getItem("jwt");
            const tenantId = getSelectedAnalyticsTenantId();
            const theme = getStoredTheme();

            setIframeSrc(`${baseUrl}${tool}/?authToken=${jwt}&tid=${tenantId}&theme=${theme}`);
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [tool, baseUrl]);

    return (
        <ToolIframe src={iframeSrc} />
    );
}
