"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { API_HOST } from "@/lib/constants";
import { clearSession, getAppHomePath, getStoredJwt } from "@/lib/authSession";

export function useRedirectIfAuthenticated() {
  const router = useRouter();

  useEffect(() => {
    const jwt = getStoredJwt();
    if (!jwt) return;

    let cancelled = false;
    axios
      .get<unknown>(`${API_HOST}/api/auth/me`, { headers: { Authorization: `Bearer ${jwt}` } })
      .then(({ data }) => {
        if (cancelled || data === null || data === undefined) return;
        window.localStorage.setItem("profile", JSON.stringify(data));
        const path = getAppHomePath();
        if (path) router.replace(path);
      })
      .catch((error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          clearSession();
        }
      });

    return () => {
      cancelled = true;
    };
  }, [router]);
}
