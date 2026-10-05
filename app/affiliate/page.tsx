import { AffiliateDashboardClient } from "@/components/affiliate/dashboard-client";
import { loadDashboardData } from "@/lib/db/dashboard-loader";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AffiliateDashboardPage() {
  const data = await loadDashboardData();
  return (
    <AffiliateDashboardClient
      affiliates={data.affiliates}
      events={data.events}
      brands={data.brands}
      threads={data.threads}
    />
  );
}
