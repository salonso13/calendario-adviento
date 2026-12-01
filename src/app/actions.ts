"use server";

import { revalidatePath } from "next/cache";
import { ensureDatabaseInitialized, getDbClient } from "@/lib/db";
import { getMadridDateParts, isDayAvailable } from "@/lib/date";

export interface ActionResult {
  ok: boolean;
  preview?: boolean;
  openedAt?: string;
  redeemedAt?: string;
  error?: string;
}

function isValidPreviewKey(previewKey?: string): boolean {
  const adminKey = process.env.NEXT_PUBLIC_ADMIN_KEY;
  return Boolean(adminKey && previewKey && previewKey === adminKey);
}

export async function openDayAction(
  dayNumber: number,
  previewKey?: string
): Promise<ActionResult> {
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 31) {
    return { ok: false, error: "Día inválido." };
  }

  const isPreview = isValidPreviewKey(previewKey);
  const madridNow = getMadridDateParts();

  if (!isPreview && !isDayAvailable(dayNumber, madridNow)) {
    return {
      ok: false,
      error: "Aún no toca abrir este día. ¡Un poquito más de paciencia!",
    };
  }

  const nowIso = new Date().toISOString();

  if (isPreview) {
    return { ok: true, preview: true, openedAt: nowIso };
  }

  await ensureDatabaseInitialized();
  const db = getDbClient();

  await db.execute({
    sql: `UPDATE days_progress
          SET is_opened = TRUE,
              opened_at = COALESCE(opened_at, ?)
          WHERE day_number = ?`,
    args: [nowIso, dayNumber],
  });

  revalidatePath("/");
  return { ok: true, preview: false, openedAt: nowIso };
}

export async function redeemDayAction(
  dayNumber: number,
  previewKey?: string
): Promise<ActionResult> {
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 31) {
    return { ok: false, error: "Día inválido." };
  }

  const isPreview = isValidPreviewKey(previewKey);
  const madridNow = getMadridDateParts();

  if (!isPreview && !isDayAvailable(dayNumber, madridNow)) {
    return {
      ok: false,
      error: "Este cupón aún no está disponible.",
    };
  }

  const nowIso = new Date().toISOString();

  if (isPreview) {
    return { ok: true, preview: true, redeemedAt: nowIso };
  }

  await ensureDatabaseInitialized();
  const db = getDbClient();

  await db.execute({
    sql: `UPDATE days_progress
          SET is_opened = TRUE,
              opened_at = COALESCE(opened_at, ?),
              is_redeemed = TRUE,
              redeemed_at = COALESCE(redeemed_at, ?)
          WHERE day_number = ?`,
    args: [nowIso, nowIso, dayNumber],
  });

  revalidatePath("/");
  return { ok: true, preview: false, redeemedAt: nowIso };
}
