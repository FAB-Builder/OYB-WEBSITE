import FabToolFrame, { ANALYTICS_TOOLS_BASE_URL } from "@/components/FabToolFrame";

export default function BrandAnalyticsToolRoute() {
  return <FabToolFrame tool="brand-analytics" baseUrl={ANALYTICS_TOOLS_BASE_URL} />;
}
