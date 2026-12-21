"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const TOOL_IFRAME_PERMISSIONS = "microphone; clipboard-read; clipboard-write";

type ToolIframeProps = {
  src: string | null;
  onLoad?: (event: React.SyntheticEvent<HTMLIFrameElement>) => void;
};

export default function ToolIframe({ src, onLoad }: ToolIframeProps) {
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
  return <iframe src={src} allow={TOOL_IFRAME_PERMISSIONS} onLoad={onLoad} className="block w-full h-[calc(100dvh-4rem)]" />;
}
