"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSignInPath, getStoredJwt } from "@/lib/authSession";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (getStoredJwt()) {
      setAuthenticated(true);
      return;
    }
    router.replace(getSignInPath());
  }, [router]);

  if (!authenticated) {
    return <main className="min-h-screen bg-[#f3f5f0]" aria-busy="true" />;
  }

  return <>{children}</>;
}
