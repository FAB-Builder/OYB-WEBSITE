"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSignInPath, getStoredJwt } from "@/lib/authSession";
import { getStoredTheme } from "@/lib/theme";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (getStoredJwt()) {
        getStoredTheme();
        setAuthenticated(true);
        return;
      }
      router.replace(getSignInPath());
    }, 0);
    return () => window.clearTimeout(timeoutId);
  }, [router]);

  if (!authenticated) {
    return <main className="min-h-screen bg-[#f3f5f0]" aria-busy="true" />;
  }

  return <>{children}</>;
}
