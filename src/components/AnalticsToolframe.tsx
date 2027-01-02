"use client";

import ToolIframe from "@/components/ToolIframe";
import {
    getSelectedAnalyticsTenantId,
    getSelectedTenantId,
    refreshSelectedWorkspace,
} from "@/lib/selectedWorkspace";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";

export const ANALYTICS_TOOLS_BASE_URL =
    process.env.NODE_ENV === "development"
        ? "http://localhost:3000/tools/"
        : "https://analytics.fabbuilder.com/tools/";

type AnalyticsToolFrame = {
    tool: string;
    baseUrl?: string;
};

export default function AnalyticsToolFrame({ tool, baseUrl = ANALYTICS_TOOLS_BASE_URL }: AnalyticsToolFrame) {
    const [iframeSrc, setIframeSrc] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        refreshSelectedWorkspace()
            .catch(() => undefined)
            .then(() => {
                if (cancelled) return;
                const jwt = window.localStorage.getItem("jwt");
                const tenantId = getSelectedAnalyticsTenantId();
                const csTenantId = getSelectedTenantId();
                const theme = getStoredTheme();

                setIframeSrc(`${baseUrl}${tool}/?authToken=${jwt}&tid=${tenantId}&csTid=${csTenantId}&mode=${theme}`);
            });

        return () => {
            cancelled = true;
        };
    }, [tool, baseUrl]);

    return (
        <ToolIframe src={iframeSrc} />
    );
}
