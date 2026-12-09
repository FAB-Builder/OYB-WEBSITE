const TOOL_IFRAME_PERMISSIONS = "microphone; clipboard-read; clipboard-write";

export default function ToolIframe({ src }: { src: string | null }) {
  if (!src) return null;
  return <iframe src={src} allow={TOOL_IFRAME_PERMISSIONS} className="block w-full h-[calc(100dvh-4rem)]" />;
}
