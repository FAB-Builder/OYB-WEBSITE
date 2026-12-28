"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BarChart3, CalendarCheck, CalendarDays, FileText, Filter, Globe, IdCard, MapPin, Megaphone, MessageCircle, MessageSquare, MonitorPlay, Presentation, QrCode, Receipt, Sparkles, ThumbsUp, Video, Workflow } from "lucide-react";
import { useLocale, useTranslations } from "@/i18n/client";
import { getWorkspaceName, readSelectedWorkspace } from "@/lib/selectedWorkspace";

const tools = [
  {
    slug: "google-business-profile",
    translationKey: "googleBusinessProfile",
    Icon: MapPin,
  },
  {
    slug: "instagram-auto-responder",
    translationKey: "instagramAutoResponder",
    Icon: MessageCircle,
  },
  {
    slug: "funnels",
    translationKey: "funnels",
    Icon: Filter,
  },
  {
    slug: "workflow",
    translationKey: "workflow",
    Icon: Workflow,
  },
  {
    slug: "campaign",
    translationKey: "campaign",
    Icon: Megaphone,
  },
  {
    slug: "messenger",
    translationKey: "messenger",
    Icon: MessageSquare,
  },
  {
    slug: "calendly",
    translationKey: "calendly",
    Icon: CalendarDays,
  },
  {
    slug: "facebook",
    translationKey: "facebook",
    Icon: ThumbsUp,
  },
  {
    slug: "zoom",
    translationKey: "zoom",
    Icon: Video,
  },
  {
    slug: "lead-forms",
    translationKey: "leadForms",
    Icon: FileText,
  },
  {
    slug: "bookings",
    translationKey: "bookings",
    Icon: CalendarCheck,
  },
  {
    slug: "invoicing",
    translationKey: "invoicing",
    Icon: Receipt,
  },
  {
    slug: "website-builder",
    translationKey: "websiteBuilder",
    Icon: Globe,
  },
  {
    slug: "recorded-webinars",
    translationKey: "recordedWebinars",
    Icon: MonitorPlay,
  },
  {
    slug: "product-demos",
    translationKey: "productDemos",
    Icon: Presentation,
  },
  {
    slug: "ai-postings",
    translationKey: "aiPostings",
    Icon: Sparkles,
  },
  {
    slug: "social-cards",
    translationKey: "socialCards",
    Icon: IdCard,
  },
  {
    slug: "engagement-qr-codes",
    translationKey: "engagementQrCodes",
    Icon: QrCode,
    externalHref: "https://portal.wapas.io/promotions/qr-forms",
  },
  {
    slug: "brand-analytics",
    translationKey: "brandAnalytics",
    Icon: BarChart3,
  },
] as const;

export default function ToolSelectionPage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [workspaceName, setWorkspaceName] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const selectedWorkspace = readSelectedWorkspace();
      if (!selectedWorkspace) {
        router.replace("/workspaces");
        return;
      }
      setWorkspaceName(getWorkspaceName(selectedWorkspace));
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [locale, router]);

  return (
    <main className="min-h-screen bg-[#f3f5f0] px-5 py-16 sm:py-20">
      <section className="mx-auto w-full max-w-5xl">
        <Link href={`/${locale}`} className="text-sm font-semibold tracking-[0.12em] text-primary">OYB</Link>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-[#202820]">{t("tools.title")}</h1>
            <p className="mt-3 text-sm text-muted-foreground">{t("tools.description")}</p>
          </div>
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{t("tools.workspace")}:</span>{" "}
            {workspaceName || t("workspace.title")}{" "}
            <Link className="font-medium text-primary underline-offset-4 hover:underline" href="/workspaces">
              {t("tools.changeWorkspace")}
            </Link>
          </div>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => {
            const { slug, translationKey, Icon } = tool;
            const externalHref = "externalHref" in tool ? tool.externalHref : undefined;
            return (
              <Link
                key={slug}
                href={externalHref ?? `/tools/${slug}`}
                target={externalHref ? "_blank" : undefined}
                rel={externalHref ? "noopener noreferrer" : undefined}
                className="group flex min-h-48 flex-col border border-black/10 bg-white p-6 shadow-[0_12px_36px_rgba(35,49,39,0.06)] transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="flex h-11 w-11 items-center justify-center bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="mt-5 flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-[#202820]">{t(`tools.${translationKey}.title`)}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 text-sm text-muted-foreground">{t(`tools.${translationKey}.description`)}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}