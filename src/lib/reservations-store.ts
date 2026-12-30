import { adminDb } from "@/lib/firebase-admin";

export type ReservationStatus = "pending" | "confirmed" | "rejected";

export interface ReservationNotifications {
  telegramSentAt?: string | null;
  receivedEmailSentAt?: string | null;
  opsHubSyncedAt?: string | null;
  decisionStatus?: "confirmed" | "rejected" | null;
  decisionEmailSentAt?: string | null;
  decisionSmsSentAt?: string | null;
  lastError?: string | null;
  updatedAt?: string;
}

export interface ReservationStoreItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
  rejectionReason?: string;
  status: ReservationStatus;
  createdAt?: string;
  updatedAt?: string;
  notifications?: ReservationNotifications;
}

export const RESERVATIONS_COLLECTION = "reservations";

export function normalizeTimestampValue(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value;
  if (value instanceof Date) return value.toISOString();
  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof (value as { toDate?: unknown }).toDate === "function"
  ) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function sanitizeNotifications(
  input?: Partial<ReservationNotifications> | null
): ReservationNotifications {
  const out: ReservationNotifications = {};
  if (!input) return out;
  if (input.telegramSentAt !== undefined) out.telegramSentAt = input.telegramSentAt;
  if (input.receivedEmailSentAt !== undefined) {
    out.receivedEmailSentAt = input.receivedEmailSentAt;
  }
  if (input.opsHubSyncedAt !== undefined) {
    out.opsHubSyncedAt = input.opsHubSyncedAt;
  }
  if (input.decisionStatus !== undefined) out.decisionStatus = input.decisionStatus;
  if (input.decisionEmailSentAt !== undefined) {
    out.decisionEmailSentAt = input.decisionEmailSentAt;
  }
  if (input.decisionSmsSentAt !== undefined) {
    out.decisionSmsSentAt = input.decisionSmsSentAt;
  }
  if (input.lastError !== undefined) out.lastError = input.lastError;
  if (input.updatedAt !== undefined) out.updatedAt = input.updatedAt;
  return out;
}

function stripUndefined(
  input: Record<string, unknown>
): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export function mapDocToReservation(
  id: string,
  raw: Record<string, unknown>
): ReservationStoreItem {
  const status: ReservationStatus =
    raw.status === "confirmed" || raw.status === "rejected"
      ? raw.status
      : "pending";

  const notes = typeof raw.notes === "string" ? raw.notes : undefined;
  const rejectionReason =
    typeof raw.rejectionReason === "string" && raw.rejectionReason.trim()
      ? raw.rejectionReason
      : undefined;
  const createdAt = normalizeTimestampValue(raw.createdAt);
  const updatedAt = normalizeTimestampValue(raw.updatedAt);
  const notifications =
    raw.notifications && typeof raw.notifications === "object"
      ? sanitizeNotifications(raw.notifications as Partial<ReservationNotifications>)
      : undefined;

  return {
    id,
    name: typeof raw.name === "string" ? raw.name : "",
    phone: typeof raw.phone === "string" ? raw.phone : "",
    email: typeof raw.email === "string" ? raw.email : "",
    date: typeof raw.date === "string" ? raw.date : "",
    time: typeof raw.time === "string" ? raw.time : "",
    guests: typeof raw.guests === "string" ? raw.guests : "",
    ...(notes !== undefined ? { notes } : {}),
    ...(rejectionReason !== undefined ? { rejectionReason } : {}),
    status,
    ...(createdAt !== undefined ? { createdAt } : {}),
    ...(updatedAt !== undefined ? { updatedAt } : {}),
    ...(notifications && Object.keys(notifications).length > 0
      ? { notifications }
      : {}),
  };
}

/**
 * Fetches a single reservation document from Cloud Firestore by ID.
 */
export async function getReservationFromStoreById(
  id: string
): Promise<ReservationStoreItem | undefined> {
  const cleanId = id.trim();
  if (!cleanId) return undefined;

  try {
    const snap = await adminDb
      .collection(RESERVATIONS_COLLECTION)
      .doc(cleanId)
      .get();

    if (!snap.exists) {
      return undefined;
    }

    const data = snap.data();
    if (!data) return undefined;

    return mapDocToReservation(snap.id, data as Record<string, unknown>);
  } catch (err) {
    console.error(
      `[ReservationsStore] Failed to fetch reservation ${cleanId}:`,
      err
    );
    throw err;
  }
}

/**
 * Fetches all reservations from Cloud Firestore sorted descending by createdAt/date.
 */
export async function getAllReservationsFromStore(): Promise<
  ReservationStoreItem[]
> {
  try {
    const snap = await adminDb.collection(RESERVATIONS_COLLECTION).get();
    const items = snap.docs.map((d) =>
      mapDocToReservation(d.id, d.data() as Record<string, unknown>)
    );

    return items.sort((a, b) =>
      String(b.createdAt || b.date || "").localeCompare(
        String(a.createdAt || a.date || "")
      )
    );
  } catch (err) {
    console.error("[ReservationsStore] Failed to list reservations:", err);
    throw err;
  }
}

/**
 * Upserts a reservation document in Cloud Firestore without overwriting an existing createdAt.
 */
export async function saveReservationToStore(
  item: ReservationStoreItem
): Promise<ReservationStoreItem> {
  const cleanId = item.id.trim();
  if (!cleanId) {
    throw new Error("Reservation ID is required");
  }

  try {
    const docRef = adminDb.collection(RESERVATIONS_COLLECTION).doc(cleanId);
    const existingSnap = await docRef.get();
    const existing =
      existingSnap.exists && existingSnap.data()
        ? mapDocToReservation(
            existingSnap.id,
            existingSnap.data() as Record<string, unknown>
          )
        : undefined;

    const nowIso = new Date().toISOString();
    const finalStatus: ReservationStatus =
      existing && existing.status !== "pending" ? existing.status : item.status;

    const mergedNotifications =
      existing?.notifications || item.notifications
        ? sanitizeNotifications({
            ...existing?.notifications,
            ...item.notifications,
          })
        : undefined;

    const createdAt = existing?.createdAt || item.createdAt || nowIso;
    const updatedAt = item.updatedAt || nowIso;

    const writePayload = stripUndefined({
      name: item.name,
      phone: item.phone,
      email: item.email,
      date: item.date,
      time: item.time,
      guests: item.guests,
      notes: item.notes ?? existing?.notes ?? "",
      rejectionReason: item.rejectionReason ?? existing?.rejectionReason,
      status: finalStatus,
      updatedAt,
      ...(existing?.createdAt ? {} : { createdAt }),
      ...(mergedNotifications && Object.keys(mergedNotifications).length > 0
        ? { notifications: mergedNotifications }
        : {}),
    });

    await docRef.set(writePayload, { merge: true });

    return {
      ...existing,
      ...item,
      id: cleanId,
      notes: item.notes ?? existing?.notes ?? "",
      ...(item.rejectionReason ?? existing?.rejectionReason
        ? { rejectionReason: item.rejectionReason ?? existing?.rejectionReason }
        : {}),
      status: finalStatus,
      createdAt,
      updatedAt,
      ...(mergedNotifications && Object.keys(mergedNotifications).length > 0
        ? { notifications: mergedNotifications }
        : {}),
    };
  } catch (err) {
    console.error(
      `[ReservationsStore] Failed to save reservation ${cleanId}:`,
      err
    );
    throw err;
  }
}

/**
 * Patches selected fields of a reservation document in Cloud Firestore.
 * Preserves existing createdAt and merges notification metadata.
 */
export async function patchReservationInStore(
  id: string,
  patch: Partial<ReservationStoreItem>
): Promise<ReservationStoreItem> {
  const cleanId = id.trim();
  if (!cleanId) {
    throw new Error("Reservation ID is required");
  }

  try {
    const docRef = adminDb.collection(RESERVATIONS_COLLECTION).doc(cleanId);
    const existingSnap = await docRef.get();
    const existing =
      existingSnap.exists && existingSnap.data()
        ? mapDocToReservation(
            existingSnap.id,
            existingSnap.data() as Record<string, unknown>
          )
        : undefined;

    const nowIso = new Date().toISOString();
    const mergedNotifications =
      existing?.notifications || patch.notifications
        ? sanitizeNotifications({
            ...existing?.notifications,
            ...patch.notifications,
          })
        : undefined;

    const { id: _ignoredId, createdAt: _ignoredCreatedAt, notifications: _ignoredNotif, ...restPatch } =
      patch;
    void _ignoredId;
    void _ignoredCreatedAt;
    void _ignoredNotif;

    const updatedAt = patch.updatedAt || nowIso;

    const writePayload = stripUndefined({
      ...restPatch,
      updatedAt,
      ...(!existing?.createdAt && patch.createdAt
        ? { createdAt: patch.createdAt }
        : {}),
      ...(mergedNotifications && Object.keys(mergedNotifications).length > 0
        ? { notifications: mergedNotifications }
        : {}),
    });

    await docRef.set(writePayload, { merge: true });

    const finalCreatedAt = existing?.createdAt || patch.createdAt;

    return {
      id: cleanId,
      name: patch.name ?? existing?.name ?? "",
      phone: patch.phone ?? existing?.phone ?? "",
      email: patch.email ?? existing?.email ?? "",
      date: patch.date ?? existing?.date ?? "",
      time: patch.time ?? existing?.time ?? "",
      guests: patch.guests ?? existing?.guests ?? "",
      ...(patch.notes ?? existing?.notes !== undefined
        ? { notes: patch.notes ?? existing?.notes }
        : {}),
      ...(patch.rejectionReason ?? existing?.rejectionReason
        ? { rejectionReason: patch.rejectionReason ?? existing?.rejectionReason }
        : {}),
      status: patch.status ?? existing?.status ?? "pending",
      ...(finalCreatedAt ? { createdAt: finalCreatedAt } : {}),
      updatedAt,
      ...(mergedNotifications && Object.keys(mergedNotifications).length > 0
        ? { notifications: mergedNotifications }
        : {}),
    };
  } catch (err) {
    console.error(
      `[ReservationsStore] Failed to patch reservation ${cleanId}:`,
      err
    );
    throw err;
  }
}

/**
 * Updates reservation status (and optional rejectionReason) in Cloud Firestore.
 */
export async function updateReservationStatusInStore(
  id: string,
  status: "confirmed" | "rejected",
  reason?: string
): Promise<ReservationStoreItem> {
  return patchReservationInStore(id, {
    status,
    ...(reason?.trim() ? { rejectionReason: reason.trim() } : {}),
    updatedAt: new Date().toISOString(),
  });
}
