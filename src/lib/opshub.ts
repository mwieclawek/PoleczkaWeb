import type { ReservationStoreItem } from "@/lib/reservations-store";

export interface OpsHubWebhookResult {
  ok: boolean;
  skipped?: boolean;
  statusCode?: number;
  error?: string;
}

export interface OpsHubReservationPayload {
  type: "TABLE_RESERVATION";
  externalId: string;
  externalSource: "bistropoleczka.pl";
  externalGuestStatus: "PENDING";
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  reservationDate: string;
  guestCount: number;
  notes: string;
}

export interface OpsHubStatusPayload {
  type: "TABLE_RESERVATION_STATUS";
  externalId: string;
  externalStatus: "confirmed" | "rejected";
  reason?: string;
}

const GROUP_9_PLUS_PREFIX =
  "[Grupa 9+ — zweryfikuj liczbę osób / ewentualny Lejek]";
const OPSHUB_TIMEOUT_MS = 8_000;

/**
 * Parses UI guest strings (e.g. "1 osoba", "4 osoby", "9+ osób") into an integer
 * and prepends the 9+ verification note when needed without duplicating it.
 */
export function parseGuestsAndNotes(
  guestsRaw: string,
  notesRaw?: string
): { guestCount: number; notes: string } {
  const cleanGuests = (guestsRaw || "").trim();
  const match = cleanGuests.match(/(\d+)(\+)?/);
  const parsedNumber = match ? Number.parseInt(match[1], 10) : NaN;
  const guestCount =
    Number.isFinite(parsedNumber) && parsedNumber > 0 ? parsedNumber : 2;
  const isGroup9Plus =
    cleanGuests.includes("9+") ||
    (Boolean(match?.[2]) && Number.isFinite(parsedNumber) && parsedNumber >= 9);

  const trimmedNotes = (notesRaw || "").trim();

  if (!isGroup9Plus) {
    return { guestCount, notes: trimmedNotes };
  }

  if (trimmedNotes.startsWith(GROUP_9_PLUS_PREFIX)) {
    return { guestCount, notes: trimmedNotes };
  }

  const notes = trimmedNotes
    ? `${GROUP_9_PLUS_PREFIX} ${trimmedNotes}`
    : GROUP_9_PLUS_PREFIX;

  return { guestCount, notes };
}

function getWarsawOffsetMinutes(utcDate: Date): number {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(utcDate);
  const lookup = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const hour = lookup("hour") === 24 ? 0 : lookup("hour");
  const asUtcMs = Date.UTC(
    lookup("year"),
    lookup("month") - 1,
    lookup("day"),
    hour,
    lookup("minute"),
    lookup("second")
  );

  return Math.round((asUtcMs - utcDate.getTime()) / 60_000);
}

function formatOffset(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  return `${sign}${hh}:${mm}`;
}

/**
 * Converts local Europe/Warsaw date (YYYY-MM-DD) and time (HH:mm) into an
 * ISO 8601 timestamp with accurate CET/CEST offset (+01:00 / +02:00).
 */
export function formatWarsawIsoTimestamp(date: string, time: string): string {
  const cleanDate = (date || "").trim();
  const cleanTime = (time || "").trim();

  const dateMatch = cleanDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const timeMatch = cleanTime.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);

  if (!dateMatch || !timeMatch) {
    if (cleanDate && cleanTime) {
      return `${cleanDate}T${cleanTime}`;
    }
    return cleanDate || new Date().toISOString();
  }

  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  const second = timeMatch[3] ? Number(timeMatch[3]) : 0;

  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59 ||
    second < 0 ||
    second > 59
  ) {
    return `${cleanDate}T${cleanTime}`;
  }

  // Two-pass calculation ensures accuracy across DST transition days.
  const wallAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const initialOffset = getWarsawOffsetMinutes(new Date(wallAsUtcMs));
  const refinedUtcMs = wallAsUtcMs - initialOffset * 60_000;
  const finalOffset = getWarsawOffsetMinutes(new Date(refinedUtcMs));

  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  const ss = String(second).padStart(2, "0");

  return `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}T${hh}:${mm}:${ss}${formatOffset(finalOffset)}`;
}

async function postToOpsHub(
  payload: OpsHubReservationPayload | OpsHubStatusPayload
): Promise<OpsHubWebhookResult> {
  const url = process.env.OPSHUB_WEBHOOK_URL?.trim();
  const apiKey = process.env.OPSHUB_WEBHOOK_API_KEY?.trim();

  if (!url || !apiKey) {
    return { ok: true, skipped: true };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(OPSHUB_TIMEOUT_MS),
    });

    if (!response.ok) {
      let detail = "";
      try {
        const text = await response.text();
        detail = text.trim().slice(0, 200);
      } catch {
        detail = "";
      }
      const errorMsg = detail
        ? `HTTP ${response.status}: ${detail}`
        : `HTTP ${response.status}`;
      console.error(
        `[OpsHub] Webhook failed (${payload.type}, ${payload.externalId}): ${errorMsg}`
      );
      return { ok: false, statusCode: response.status, error: errorMsg };
    }

    return { ok: true, statusCode: response.status };
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error(
      `[OpsHub] Webhook exception (${payload.type}, ${payload.externalId}): ${errorMsg}`
    );
    return { ok: false, error: errorMsg };
  }
}

export async function pushReservationToOpsHub(
  item: ReservationStoreItem
): Promise<OpsHubWebhookResult> {
  const { guestCount, notes } = parseGuestsAndNotes(item.guests, item.notes);

  const payload: OpsHubReservationPayload = {
    type: "TABLE_RESERVATION",
    externalId: item.id,
    externalSource: "bistropoleczka.pl",
    externalGuestStatus: "PENDING",
    guestName: item.name,
    guestPhone: item.phone,
    guestEmail: item.email,
    reservationDate: formatWarsawIsoTimestamp(item.date, item.time),
    guestCount,
    notes,
  };

  return postToOpsHub(payload);
}

export async function pushReservationStatusToOpsHub(params: {
  id: string;
  status: "confirmed" | "rejected";
  reason?: string;
}): Promise<OpsHubWebhookResult> {
  const cleanReason = params.reason?.trim();

  const payload: OpsHubStatusPayload = {
    type: "TABLE_RESERVATION_STATUS",
    externalId: params.id,
    externalStatus: params.status,
    ...(cleanReason ? { reason: cleanReason } : {}),
  };

  return postToOpsHub(payload);
}
