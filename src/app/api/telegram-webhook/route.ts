import { NextRequest, NextResponse } from "next/server";
import { processReservationStatusChange } from "@/lib/reservation-notifications";
import type { ReservationStoreItem } from "@/lib/reservations-store";
import {
  answerTelegramCallbackQuery,
  editTelegramMessage,
  escapeTelegramHtml,
} from "@/lib/telegram";

interface TelegramWebhookBody {
  callback_query?: {
    id?: string;
    data?: string;
    message?: {
      message_id?: number;
      text?: string;
      chat?: {
        id?: string | number;
      };
    };
  };
}

/**
 * Extracts reservation contact & booking fields from the original Telegram message text
 * as a resilient fallback if Firestore or the local container store is temporarily unavailable.
 */
function parseReservationFromTelegramText(
  text: string
): Partial<ReservationStoreItem> | undefined {
  if (!text) return undefined;

  const extractAfter = (label: string): string => {
    const line = text
      .split("\n")
      .find((l) => l.includes(`${label}:`));
    if (!line) return "";
    const idx = line.indexOf(`${label}:`);
    return idx >= 0 ? line.slice(idx + label.length + 1).trim() : "";
  };

  const name = extractAfter("Imię i Nazwisko");
  const phone = extractAfter("Telefon");
  const email = extractAfter("E-mail");
  const date = extractAfter("Data");
  const time = extractAfter("Godzina");
  const guests = extractAfter("Liczba osób");
  const rawNotes = extractAfter("Uwagi");
  const notes = rawNotes && rawNotes !== "Brak" ? rawNotes : "";

  if (!name && !phone && !email && !date && !time) {
    return undefined;
  }

  return {
    ...(name && name !== "-" ? { name } : {}),
    ...(phone && phone !== "-" ? { phone } : {}),
    ...(email && email !== "-" ? { email } : {}),
    ...(date && date !== "-" ? { date } : {}),
    ...(time && time !== "-" ? { time } : {}),
    ...(guests && guests !== "-" ? { guests } : {}),
    ...(notes ? { notes } : {}),
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TelegramWebhookBody;

    const callbackQuery = body?.callback_query;
    if (!callbackQuery) {
      return NextResponse.json({ ok: true, message: "Not a callback query" });
    }

    const callbackData = callbackQuery.data || "";
    const callbackQueryId = callbackQuery.id || "";
    const message = callbackQuery.message;
    const chatId = message?.chat?.id;
    const messageId = message?.message_id;
    const originalText = message?.text || "";

    let newStatus: "confirmed" | "rejected" | null = null;
    let reservationId = "";

    if (callbackData.startsWith("accept_")) {
      newStatus = "confirmed";
      reservationId = callbackData.slice("accept_".length);
    } else if (callbackData.startsWith("confirm_")) {
      newStatus = "confirmed";
      reservationId = callbackData.slice("confirm_".length);
    } else if (callbackData.startsWith("reject_")) {
      newStatus = "rejected";
      reservationId = callbackData.slice("reject_".length);
    } else if (callbackData.startsWith("decline_")) {
      newStatus = "rejected";
      reservationId = callbackData.slice("decline_".length);
    } else if (callbackData.startsWith("cancel_")) {
      newStatus = "rejected";
      reservationId = callbackData.slice("cancel_".length);
    }

    if (!newStatus || !reservationId) {
      return NextResponse.json({ ok: true, message: "Ignored callback data" });
    }

    const fallbackReservation = parseReservationFromTelegramText(originalText);

    const result = await processReservationStatusChange({
      id: reservationId,
      status: newStatus,
      source: "telegram_webhook",
      fallbackReservation,
    });

    const alertMessage = result.skippedDuplicate
      ? "ℹ️ Status tej rezerwacji był już wcześniej zapisany."
      : newStatus === "confirmed"
      ? "✅ Rezerwacja została zaakceptowana!"
      : "❌ Rezerwacja została odrzucona.";

    if (callbackQueryId) {
      await answerTelegramCallbackQuery(callbackQueryId, alertMessage);
    }

    if (chatId && messageId) {
      const escapedOriginal = escapeTelegramHtml(originalText);
      const statusBadge =
        newStatus === "confirmed"
          ? "\n\n✅ <b>STATUS: ZAAKCEPTOWANO PRZEZ OPERATORA</b>"
          : "\n\n❌ <b>STATUS: ODRZUCONO PRZEZ OPERATORA</b>";

      const emailStatusLine = result.skippedDuplicate
        ? ""
        : result.emailSent
        ? "\n✉️ <i>E-mail do gościa: wysłany</i>"
        : result.notifications?.lastError
        ? `\n⚠️ <i>Powiadomienie e-mail: ${escapeTelegramHtml(
            result.notifications.lastError
          )}</i>`
        : "";

      const updatedHtml = originalText.includes("STATUS:")
        ? escapedOriginal
        : `${escapedOriginal}${statusBadge}${emailStatusLine}`;

      await editTelegramMessage(chatId, messageId, updatedHtml);
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Telegram webhook error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Internal Error",
      },
      { status: 500 }
    );
  }
}
