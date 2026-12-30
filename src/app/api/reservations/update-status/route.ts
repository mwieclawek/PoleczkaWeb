import { NextRequest, NextResponse } from "next/server";
import {
  createUnauthorizedAdminResponse,
  isAuthorizedAdminRequest,
  isAuthorizedOpsHubCallback,
} from "@/lib/admin-auth";
import { processReservationStatusChange } from "@/lib/reservation-notifications";
import type { ReservationStoreItem } from "@/lib/reservations-store";

export async function POST(req: NextRequest) {
  const isAdmin = isAuthorizedAdminRequest(req);
  const isOpsHub = isAuthorizedOpsHubCallback(req);

  if (!isAdmin && !isOpsHub) {
    return createUnauthorizedAdminResponse();
  }

  try {
    const body = (await req.json()) as {
      id?: unknown;
      status?: unknown;
      reason?: unknown;
      source?: unknown;
      reservation?: unknown;
    } | null;

    const rawId = body?.id;
    const rawStatus = body?.status;

    const normalizedStatus =
      rawStatus === "cancelled" || rawStatus === "declined"
        ? "rejected"
        : rawStatus === "confirmed" || rawStatus === "rejected"
        ? rawStatus
        : null;

    if (!rawId || !normalizedStatus) {
      return NextResponse.json(
        { ok: false, error: "Invalid payload" },
        { status: 400 }
      );
    }

    const fallbackReservation =
      body?.reservation && typeof body.reservation === "object"
        ? (body.reservation as Partial<ReservationStoreItem>)
        : undefined;

    const source =
      isOpsHub || body?.source === "opshub" ? "opshub" : "admin_panel";

    const result = await processReservationStatusChange({
      id: String(rawId),
      status: normalizedStatus,
      reason: typeof body?.reason === "string" ? body.reason : undefined,
      source,
      fallbackReservation,
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("Failed to update reservation status API:", error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Server Error",
      },
      { status: 500 }
    );
  }
}
