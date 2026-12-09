import { NextRequest, NextResponse } from "next/server";
import { processNewReservation } from "@/lib/reservation-notifications";

function generateReservationId(): string {
  return `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as Record<string, unknown> | null;

    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    const phone = typeof payload?.phone === "string" ? payload.phone.trim() : "";
    const email = typeof payload?.email === "string" ? payload.email.trim() : "";
    const date = typeof payload?.date === "string" ? payload.date.trim() : "";
    const time = typeof payload?.time === "string" ? payload.time.trim() : "";
    const guests = typeof payload?.guests === "string" ? payload.guests.trim() : "";
    const notes = typeof payload?.notes === "string" ? payload.notes.trim() : "";
    const id =
      typeof payload?.id === "string" && payload.id.trim()
        ? payload.id.trim()
        : generateReservationId();

    if (!name || !phone || !email || !date || !time || !guests) {
      return NextResponse.json(
        { ok: false, error: "Brak wymaganych danych rezerwacji" },
        { status: 400 }
      );
    }

    const result = await processNewReservation({
      id,
      name,
      phone,
      email,
      date,
      time,
      guests,
      notes,
    });

    return NextResponse.json(
      {
        ...result,
        telegram: result.telegramSent,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Create reservation API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to create reservation",
      },
      { status: 500 }
    );
  }
}
