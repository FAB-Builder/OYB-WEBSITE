"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const TOOL_IFRAME_PERMISSIONS = "microphone; clipboard-read; clipboard-write";

export default function ToolIframe({ src }: { src: string | null }) {
  const router = useRouter();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      const action = data?.action;
      if (action === "BACK_TO_HOME") {
        router.push("/tools");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [router]);

  if (!src) return null;
  return <iframe src={src} allow={TOOL_IFRAME_PERMISSIONS} className="block w-full h-[calc(100dvh-4rem)]" />;
}
