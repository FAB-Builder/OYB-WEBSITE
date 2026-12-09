"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2 } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { getSelectedWorkspaceName } from "@/lib/selectedWorkspace";

export default function SelectedWorkspaceLink() {
  const t = useTranslations();
  const pathname = usePathname();
  const [workspaceName, setWorkspaceName] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setWorkspaceName(getSelectedWorkspaceName()), 0);
    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  if (!workspaceName) return null;

  return (
    <Link
      href="/workspaces"
      title={t("tools.changeWorkspace")}
      className="flex max-w-[14rem] items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <Building2 aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span className="sr-only">{t("tools.workspace")}:</span>
      <span className="truncate font-medium text-foreground">{workspaceName}</span>
    </Link>
  );
}
