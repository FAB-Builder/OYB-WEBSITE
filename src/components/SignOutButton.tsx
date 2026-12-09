"use client";

import { LogOut } from "lucide-react";
import { useTranslations } from "@/i18n/client";
import { Button } from "@/components/ui/button";
import { trackCtaClick } from "@/lib/analytics";
import { clearSession, getSignInPath } from "@/lib/authSession";

export default function SignOutButton() {
  const t = useTranslations();

  function signOut() {
    trackCtaClick("sign_out", "app_header", t("header.signOut"), () => {
      const signInPath = getSignInPath();
      clearSession();
      window.location.href = signInPath;
    });
  }

  return (
    <Button variant="ghost" size="sm" onClick={signOut}>
      <LogOut aria-hidden="true" className="h-4 w-4" />
      {t("header.signOut")}
    </Button>
  );
}
