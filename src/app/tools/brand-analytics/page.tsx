import FabToolFrame, { ANALYTICS_TOOLS_BASE_URL } from "@/components/FabToolFrame";

export default function BrandAnalyticsToolRoute() {
  return <FabToolFrame tool="reports" baseUrl={ANALYTICS_TOOLS_BASE_URL} />;
}
