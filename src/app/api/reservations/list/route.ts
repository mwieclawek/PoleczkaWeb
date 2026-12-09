import { NextRequest, NextResponse } from "next/server";
import {
  createUnauthorizedAdminResponse,
  isAuthorizedAdminRequest,
} from "@/lib/admin-auth";
import { getAllReservationsFromStore } from "@/lib/reservations-store";

export async function GET(req: NextRequest) {
  if (!isAuthorizedAdminRequest(req)) {
    return createUnauthorizedAdminResponse();
  }

  try {
    const reservations = await getAllReservationsFromStore();
    return NextResponse.json({ ok: true, reservations });
  } catch (error: unknown) {
    console.error("Failed to fetch reservations API:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error ? error.message : "Failed to fetch reservations",
      },
      { status: 500 }
    );
  }
}
