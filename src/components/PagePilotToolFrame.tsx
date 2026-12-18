"use client";

import ToolIframe from "@/components/ToolIframe";
import { getSelectedPagePilotTenantId } from "@/lib/selectedWorkspace";
import { getStoredTheme } from "@/lib/theme";
import { useEffect, useState } from "react";

export const PAGEPILOT_TOOLS_BASE_URL = "https://pagepilot.fabbuilder.com/tools/";

type PagePilotToolFrame = {
    tool: string;
    baseUrl?: string;
};

export default function PagePilotToolFrame({ tool, baseUrl = PAGEPILOT_TOOLS_BASE_URL }: PagePilotToolFrame) {
    const [iframeSrc, setIframeSrc] = useState<string | null>(null);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            const jwt = window.localStorage.getItem("jwt");
            const tenantId = getSelectedPagePilotTenantId();
            const theme = getStoredTheme();

            setIframeSrc(`${baseUrl}${tool}/?authToken=${jwt}&tid=${tenantId}&theme=${theme}`);
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [tool, baseUrl]);

    return (
        <ToolIframe src={iframeSrc} />
    );
}
