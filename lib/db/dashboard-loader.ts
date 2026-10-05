import "server-only";
import {
  affiliates as fixtureAffiliates,
  brands as fixtureBrands,
  emailThreads as fixtureThreads,
  events as fixtureEvents,
} from "@/lib/affiliate-data";
import {
  fetchDashboardSnapshot,
  fetchPayouts,
  type DashboardSnapshot,
  type Payout,
} from "@/lib/db/queries";
import { isDatabaseConfigured } from "@/lib/db/supabase";

const fixtureSnapshot: DashboardSnapshot = {
  affiliates: fixtureAffiliates,
  events: fixtureEvents,
  brands: fixtureBrands,
  threads: fixtureThreads,
};

export type DashboardData = DashboardSnapshot & {
  payouts: Payout[];
  source: "database" | "fixtures";
};

export async function loadDashboardData(): Promise<DashboardData> {
  if (!isDatabaseConfigured()) {
    return { ...fixtureSnapshot, payouts: [], source: "fixtures" };
  }
  const [snapshot, payouts] = await Promise.all([
    fetchDashboardSnapshot(),
    fetchPayouts(),
  ]);
  if (!snapshot) {
    return { ...fixtureSnapshot, payouts: [], source: "fixtures" };
  }
  return { ...snapshot, payouts, source: "database" };
}
