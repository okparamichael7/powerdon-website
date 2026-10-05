"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { appendThreadMessage } from "@/lib/db/queries";
import { isDatabaseConfigured } from "@/lib/db/supabase";

const replySchema = z.object({
  threadId: z.string().min(1),
  authorName: z.string().min(1).max(120),
  authorEmail: z.string().email(),
  body: z.string().min(1).max(10_000),
  from: z.enum(["affiliate", "organiser"]).default("affiliate"),
});

export type ThreadReplyInput = z.infer<typeof replySchema>;

export type ThreadReplyResult =
  | { ok: true }
  | { ok: false; error: string; status: number };

export async function postThreadReply(
  input: ThreadReplyInput,
): Promise<ThreadReplyResult> {
  const parsed = replySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid reply", status: 400 };
  }
  if (!isDatabaseConfigured()) {
    // Preview deploys without a DB: UI already treats this as a no-op.
    return { ok: true };
  }
  const result = await appendThreadMessage(parsed.data);
  if (!result.ok) {
    return { ok: false, error: result.error ?? "insert_failed", status: 500 };
  }
  revalidatePath("/affiliate");
  return { ok: true };
}
