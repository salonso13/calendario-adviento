import { NextRequest, NextResponse } from "next/server";
import { ADVENT_DAYS } from "@/data/days";
import { getMadridDateParts } from "@/lib/date";
import { ensureDatabaseInitialized, getAllDaysProgress, getDbClient } from "@/lib/db";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildWhatsAppMessage(dayNumber: number, appUrl: string): string {
  const templates = [
    `Buenos días, mi amor 🎄✨ Ya tienes desbloqueado el Día ${dayNumber} de Nuestro Diciembre. Corre a abrir tu sorpresa de hoy aquí 👉 ${appUrl}`,
    `¡Hola preciosa! ❤️ Hoy es Día ${dayNumber} de diciembre y te espera una nueva sorpresa en nuestro calendario 🎁 Ábrela cuando quieras: ${appUrl}`,
    `Buenos días cariño 🕯️✨ El Día ${dayNumber} de Nuestro Diciembre ya está listo para ti. Descubre tu cupón de hoy aquí: ${appUrl}`,
  ];
  return templates[(dayNumber - 1) % templates.length];
}

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");
  const secretParam = request.nextUrl.searchParams.get("secret");
  const force = request.nextUrl.searchParams.get("force") === "true";

  const isAuthorized =
    Boolean(cronSecret) &&
    (authHeader === `Bearer ${cronSecret}` || secretParam === cronSecret);

  if (!isAuthorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const madridNow = getMadridDateParts();
  const isDecember = madridNow.month === 12 && madridNow.day >= 1 && madridNow.day <= 31;

  if (!isDecember && !force) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: "Outside December (1-31)",
      madridNow,
    });
  }

  const targetDay = isDecember ? madridNow.day : 1;

  await ensureDatabaseInitialized();
  const allProgress = await getAllDaysProgress();
  const todayRow = allProgress.find((r) => r.day_number === targetDay);

  if (todayRow?.reminder_sent && !force) {
    return NextResponse.json({
      ok: true,
      skipped: true,
      reason: `Reminder already sent for day ${targetDay}`,
    });
  }

  const openedCount = allProgress.filter((r) => r.is_opened).length;
  const redeemedCount = allProgress.filter((r) => r.is_redeemed).length;
  const unredeemedOpened = allProgress.filter(
    (r) => r.is_opened && !r.is_redeemed
  );
  const missedUnopened = allProgress.filter(
    (r) => r.day_number < targetDay && !r.is_opened
  );

  const dayContent = ADVENT_DAYS.find((d) => d.day === targetDay);
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const whatsappText = buildWhatsAppMessage(targetDay, appUrl);

  const missedNote =
    missedUnopened.length > 0
      ? `\n⏳ <b>Días anteriores sin abrir:</b> ${missedUnopened
          .map((d) => `Día ${d.day_number}`)
          .join(", ")}`
      : `\n✨ ¡Lleva todos los días anteriores abiertos al día!`;

  const unredeemedNote =
    unredeemedOpened.length > 0
      ? `\n🎟️ <b>Abiertos pendientes de canjear (${unredeemedOpened.length}):</b> ${unredeemedOpened
          .map((d) => `Día ${d.day_number}`)
          .join(", ")}`
      : "";

  const telegramMessage = [
    `🎄 <b>Buenos días Sergio</b>, hoy es <b>Día ${targetDay} de diciembre</b>.`,
    dayContent
      ? `🎁 <b>Sorpresa de hoy:</b> ${escapeHtml(dayContent.title)}`
      : "",
    `📊 Lleva <b>${openedCount} de 31</b> abiertos y <b>${redeemedCount}</b> canjeados (<b>${unredeemedOpened.length}</b> pendientes de canjear).${missedNote}${unredeemedNote}`,
    ``,
    `💌 <b>Copia y pega para enviárselo por WhatsApp (toca para copiar):</b>`,
    `<code>${escapeHtml(whatsappText)}</code>`,
  ]
    .filter(Boolean)
    .join("\n");

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return NextResponse.json(
      { error: "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID" },
      { status: 500 }
    );
  }

  const isPublicButtonUrl =
    /^https?:\/\//i.test(appUrl) &&
    !/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(appUrl);

  const payload: Record<string, unknown> = {
    chat_id: chatId,
    text: telegramMessage,
    parse_mode: "HTML",
  };

  if (isPublicButtonUrl) {
    payload.reply_markup = {
      inline_keyboard: [
        [
          {
            text: "🎄 Abrir Nuestro Diciembre",
            url: appUrl,
          },
        ],
      ],
    };
  }

  const tgRes = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );

  const tgData = await tgRes.json();

  if (!tgRes.ok || !tgData.ok) {
    return NextResponse.json(
      { error: "Telegram API error", details: tgData },
      { status: 502 }
    );
  }

  if (!force) {
    const db = getDbClient();
    await db.execute({
      sql: `UPDATE days_progress SET reminder_sent = TRUE WHERE day_number = ?`,
      args: [targetDay],
    });
  }

  return NextResponse.json({
    ok: true,
    day: targetDay,
    force,
    openedCount,
    redeemedCount,
    pendingRedeemCount: unredeemedOpened.length,
    missedUnopenedCount: missedUnopened.length,
  });
}
