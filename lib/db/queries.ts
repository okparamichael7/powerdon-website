import "server-only";
import { getSupabase } from "@/lib/db/supabase";
import type {
  Affiliate,
  AffiliateBrand,
  AffiliateEvent,
  EmailThread,
  ThreadMessage,
} from "@/lib/affiliate-data";

export type Payout = {
  id: string;
  affiliateId: string;
  eventId: string | null;
  amountCents: number;
  currency: string;
  status: "scheduled" | "processing" | "paid" | "on-hold";
  scheduledFor: string | null;
  paidAt: string | null;
  reference: string | null;
  createdAt: string;
};

export type AffiliateSignupRecord = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  message: string | null;
  status: "new" | "reviewing" | "approved" | "rejected";
  createdAt: string;
};

export type DashboardSnapshot = {
  affiliates: Affiliate[];
  events: AffiliateEvent[];
  brands: AffiliateBrand[];
  threads: EmailThread[];
};

type DbBrand = {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
};

type DbEvent = {
  id: string;
  name: string;
  event_date: string;
  location: string;
  brand_id: string;
  rentals: number;
  rental_price: number;
  commission_percent: number;
  status: AffiliateEvent["status"];
};

type DbAffiliate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  joined_at: string;
  avatar_initials: string;
  referral_code: string;
};

type DbThreadMessage = {
  id: string;
  thread_id: string;
  from_role: ThreadMessage["from"];
  author_name: string;
  author_email: string;
  body: string;
  sent_at: string;
};

type DbThread = {
  id: string;
  subject: string;
  affiliate_id: string;
  organiser_name: string;
  organiser_email: string;
  event_id: string;
  status: EmailThread["status"];
  last_activity_at: string;
};

function mapBrand(row: DbBrand): AffiliateBrand {
  return {
    id: row.id,
    name: row.name,
    logo: row.logo,
    industry: row.industry,
    description: row.description,
  };
}

function mapEvent(row: DbEvent): AffiliateEvent {
  return {
    id: row.id,
    name: row.name,
    date: row.event_date,
    location: row.location,
    brandId: row.brand_id,
    rentals: row.rentals,
    rentalPrice: row.rental_price,
    commissionPercent: row.commission_percent,
    status: row.status,
  };
}

function mapAffiliate(
  row: DbAffiliate,
  eventIds: string[],
  brandIds: string[],
): Affiliate {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    joinedAt: row.joined_at,
    avatarInitials: row.avatar_initials,
    referralCode: row.referral_code,
    eventIds,
    brandIds,
  };
}

function mapMessage(row: DbThreadMessage): ThreadMessage {
  return {
    id: row.id,
    from: row.from_role,
    authorName: row.author_name,
    authorEmail: row.author_email,
    sentAt: row.sent_at,
    body: row.body,
  };
}

export async function fetchDashboardSnapshot(): Promise<DashboardSnapshot | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  const [brandsRes, eventsRes, affiliatesRes, affEventsRes, affBrandsRes, threadsRes, messagesRes] =
    await Promise.all([
      supabase.from("brands").select("*").order("name"),
      supabase.from("events").select("*").order("event_date"),
      supabase.from("affiliates").select("*").order("joined_at"),
      supabase.from("affiliate_events").select("affiliate_id, event_id"),
      supabase.from("affiliate_brands").select("affiliate_id, brand_id"),
      supabase.from("email_threads").select("*").order("last_activity_at", { ascending: false }),
      supabase.from("thread_messages").select("*").order("sent_at"),
    ]);

  for (const res of [
    brandsRes, eventsRes, affiliatesRes, affEventsRes, affBrandsRes, threadsRes, messagesRes,
  ]) {
    if (res.error) {
      console.error("[affiliate db] query failed:", res.error);
      return null;
    }
  }

  const brands = (brandsRes.data as DbBrand[]).map(mapBrand);
  const events = (eventsRes.data as DbEvent[]).map(mapEvent);

  const eventIdsByAffiliate = new Map<string, string[]>();
  for (const row of affEventsRes.data as { affiliate_id: string; event_id: string }[]) {
    const list = eventIdsByAffiliate.get(row.affiliate_id) ?? [];
    list.push(row.event_id);
    eventIdsByAffiliate.set(row.affiliate_id, list);
  }
  const brandIdsByAffiliate = new Map<string, string[]>();
  for (const row of affBrandsRes.data as { affiliate_id: string; brand_id: string }[]) {
    const list = brandIdsByAffiliate.get(row.affiliate_id) ?? [];
    list.push(row.brand_id);
    brandIdsByAffiliate.set(row.affiliate_id, list);
  }

  const affiliates = (affiliatesRes.data as DbAffiliate[]).map((row) =>
    mapAffiliate(
      row,
      eventIdsByAffiliate.get(row.id) ?? [],
      brandIdsByAffiliate.get(row.id) ?? [],
    ),
  );

  const messagesByThread = new Map<string, ThreadMessage[]>();
  for (const row of messagesRes.data as DbThreadMessage[]) {
    const list = messagesByThread.get(row.thread_id) ?? [];
    list.push(mapMessage(row));
    messagesByThread.set(row.thread_id, list);
  }

  const affiliateNameById = new Map(affiliates.map((a) => [a.id, a.name] as const));
  const eventNameById = new Map(events.map((e) => [e.id, e.name] as const));

  const threads: EmailThread[] = (threadsRes.data as DbThread[]).map((row) => ({
    id: row.id,
    subject: row.subject,
    affiliateId: row.affiliate_id,
    affiliateName: affiliateNameById.get(row.affiliate_id) ?? "",
    organiserName: row.organiser_name,
    organiserEmail: row.organiser_email,
    eventId: row.event_id,
    eventName: eventNameById.get(row.event_id) ?? "",
    status: row.status,
    lastActivityAt: row.last_activity_at,
    messages: messagesByThread.get(row.id) ?? [],
  }));

  return { affiliates, events, brands, threads };
}

export async function fetchPayouts(): Promise<Payout[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("payouts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((row) => ({
    id: row.id,
    affiliateId: row.affiliate_id,
    eventId: row.event_id,
    amountCents: row.amount_cents,
    currency: row.currency,
    status: row.status,
    scheduledFor: row.scheduled_for,
    paidAt: row.paid_at,
    reference: row.reference,
    createdAt: row.created_at,
  }));
}

export async function insertAffiliateSignup(input: {
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  message?: string | null;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const supabase = getSupabase();
  if (!supabase) {
    return { ok: false, error: "database_not_configured" };
  }
  const { data, error } = await supabase
    .from("affiliate_signups")
    .insert({
      name: input.name,
      email: input.email,
      company: input.company ?? null,
      phone: input.phone ?? null,
      message: input.message ?? null,
    })
    .select("id")
    .single();
  if (error || !data) {
    return { ok: false, error: error?.message ?? "insert_failed" };
  }
  return { ok: true, id: data.id as string };
}

export async function appendThreadMessage(input: {
  threadId: string;
  authorName: string;
  authorEmail: string;
  body: string;
  from: "affiliate" | "organiser";
}): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabase();
  if (!supabase) return { ok: false, error: "database_not_configured" };
  const sentAt = new Date().toISOString();
  const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const { error: insertError } = await supabase.from("thread_messages").insert({
    id,
    thread_id: input.threadId,
    from_role: input.from,
    author_name: input.authorName,
    author_email: input.authorEmail,
    body: input.body,
    sent_at: sentAt,
  });
  if (insertError) return { ok: false, error: insertError.message };
  const { error: updateError } = await supabase
    .from("email_threads")
    .update({
      last_activity_at: sentAt,
      status: input.from === "affiliate" ? "awaiting-reply" : "open",
    })
    .eq("id", input.threadId);
  if (updateError) return { ok: false, error: updateError.message };
  return { ok: true };
}
