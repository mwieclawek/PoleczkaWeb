import { adminDb } from "@/lib/firebase-admin";
import { isValidEmail, sendReservationEmail, type EmailSendResult } from "@/lib/mail";
import { isSmsEnabled, normalizePhoneNumber, sendReservationSms, type SmsSendResult } from "@/lib/sms";
import {
  RESERVATIONS_COLLECTION,
  getReservationFromStoreById,
  patchReservationInStore,
  sanitizeNotifications,
  saveReservationToStore,
  type ReservationNotifications,
  type ReservationStatus,
  type ReservationStoreItem,
} from "@/lib/reservations-store";
import {
  pushReservationStatusToOpsHub,
  pushReservationToOpsHub,
  type OpsHubWebhookResult,
} from "@/lib/opshub";
import { sendTelegramNotification } from "@/lib/telegram";

export interface NewReservationInput {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}

export interface NewReservationResult {
  ok: boolean;
  id: string;
  persistedToFirestore: boolean;
  telegramSent: boolean;
  emailSent: boolean;
  skippedDuplicateEmail: boolean;
  notifications: ReservationNotifications;
}

export interface StatusChangeInput {
  id: string;
  status: "confirmed" | "rejected";
  reason?: string;
  source: "admin_panel" | "telegram_webhook" | "opshub" | "script";
  fallbackReservation?: Partial<ReservationStoreItem>;
}

export interface StatusChangeResult {
  ok: boolean;
  id: string;
  status: "confirmed" | "rejected";
  skippedDuplicate: boolean;
  emailSent: boolean;
  smsSent: boolean;
  smsDryRun?: boolean;
  notifications: ReservationNotifications;
}

const globalLocks = globalThis as unknown as {
  __poleczka_reservation_locks__?: Map<string, Promise<unknown>>;
};

function getLockMap(): Map<string, Promise<unknown>> {
  if (!globalLocks.__poleczka_reservation_locks__) {
    globalLocks.__poleczka_reservation_locks__ = new Map();
  }
  return globalLocks.__poleczka_reservation_locks__;
}

/**
 * Serializes operations per reservation ID on the current server instance
 * to prevent concurrent double-clicks or parallel webhooks from sending duplicates.
 */
async function withReservationLock<T>(
  id: string,
  fn: () => Promise<T>
): Promise<T> {
  const locks = getLockMap();
  const previous = locks.get(id) ?? Promise.resolve();
  const run = previous.catch(() => undefined).then(fn);
  const tracked = run.catch(() => undefined);
  locks.set(id, tracked);
  try {
    return await run;
  } finally {
    if (locks.get(id) === tracked) {
      locks.delete(id);
    }
  }
}

function extractNotificationsFromFirestore(
  raw: Record<string, unknown> | null | undefined
): ReservationNotifications {
  if (!raw || typeof raw.notifications !== "object" || raw.notifications === null) {
    return {};
  }
  return sanitizeNotifications(
    raw.notifications as Partial<ReservationNotifications>
  );
}

function parseReservationStatus(value: unknown): ReservationStatus | undefined {
  if (value === "pending" || value === "confirmed" || value === "rejected") {
    return value;
  }
  return undefined;
}

function mergeReservationData(
  id: string,
  fsData: Record<string, unknown> | null | undefined,
  fallback?: Partial<ReservationStoreItem>
): ReservationStoreItem {
  const pickStr = (fsVal: unknown, fbVal: string | undefined): string => {
    if (typeof fsVal === "string" && fsVal.trim()) return fsVal;
    if (fbVal && fbVal.trim()) return fbVal;
    return "";
  };

  const fsStatus = parseReservationStatus(fsData?.status);
  const status: ReservationStatus = fsStatus || fallback?.status || "pending";

  const notes =
    typeof fsData?.notes === "string" ? fsData.notes : fallback?.notes ?? "";

  const rejectionReason =
    typeof fsData?.rejectionReason === "string" && fsData.rejectionReason.trim()
      ? fsData.rejectionReason
      : fallback?.rejectionReason;

  return {
    id,
    name: pickStr(fsData?.name, fallback?.name),
    phone: pickStr(fsData?.phone, fallback?.phone),
    email: pickStr(fsData?.email, fallback?.email),
    date: pickStr(fsData?.date, fallback?.date),
    time: pickStr(fsData?.time, fallback?.time),
    guests: pickStr(fsData?.guests, fallback?.guests),
    notes,
    ...(rejectionReason ? { rejectionReason } : {}),
    status,
    notifications: sanitizeNotifications(
      extractNotificationsFromFirestore(fsData)
    ),
  };
}

/**
 * Handles a newly submitted reservation:
 * 1. Persists reservation in Cloud Firestore via firebase-admin (`await`).
 * 2. Sends Telegram notification to staff (idempotent per reservation ID).
 * 3. Sends ONLY an e-mail confirmation of receipt to the guest (no SMS on pending).
 * 4. Persists notification delivery metadata back to Cloud Firestore (`await`).
 */
export async function processNewReservation(
  input: NewReservationInput
): Promise<NewReservationResult> {
  const id = input.id.trim();

  return withReservationLock(id, async () => {
    const existing = await getReservationFromStoreById(id);

    const existingNotifications = sanitizeNotifications(existing?.notifications);
    const status: ReservationStatus =
      existing?.status && existing.status !== "pending"
        ? existing.status
        : "pending";

    const currentNotifications: ReservationNotifications = {
      ...existingNotifications,
      updatedAt: new Date().toISOString(),
    };

    const itemToStore: ReservationStoreItem = {
      id,
      name: input.name.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
      date: input.date.trim(),
      time: input.time.trim(),
      guests: input.guests.trim(),
      notes: input.notes?.trim() || "",
      status,
      ...(existing?.createdAt ? { createdAt: existing.createdAt } : {}),
      notifications: currentNotifications,
    };

    await saveReservationToStore(itemToStore);

    const errors: string[] = [];

    // 1. Telegram notification to restaurant staff
    if (!currentNotifications.telegramSentAt) {
      try {
        const tgOk = await sendTelegramNotification({
          id: itemToStore.id,
          name: itemToStore.name,
          phone: itemToStore.phone,
          email: itemToStore.email,
          date: itemToStore.date,
          time: itemToStore.time,
          guests: itemToStore.guests,
          notes: itemToStore.notes,
        });
        if (tgOk) {
          currentNotifications.telegramSentAt = new Date().toISOString();
        } else {
          errors.push("telegram: send failed");
        }
      } catch (err) {
        console.error("[Notifications] Telegram error on new reservation:", err);
        errors.push(
          `telegram: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }

    // 2. Guest pending receipt e-mail (ONLY email on pending; NO SMS)
    let skippedDuplicateEmail = false;
    if (currentNotifications.receivedEmailSentAt) {
      skippedDuplicateEmail = true;
    } else {
      try {
        const mailRes = await sendReservationEmail({
          to: itemToStore.email,
          name: itemToStore.name,
          date: itemToStore.date,
          time: itemToStore.time,
          guests: itemToStore.guests,
          notes: itemToStore.notes,
          status: "pending",
        });

        if (mailRes.sent) {
          currentNotifications.receivedEmailSentAt = new Date().toISOString();
        } else if (mailRes.error && !mailRes.skipped) {
          errors.push(`pending_email: ${mailRes.error}`);
        }
      } catch (err) {
        console.error("[Notifications] Pending email exception:", err);
        errors.push(
          `pending_email: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }

    // 3. OpsHub webhook sync (strictly failure-isolated)
    if (!currentNotifications.opsHubSyncedAt) {
      try {
        const opsHubRes = await pushReservationToOpsHub(itemToStore);
        if (opsHubRes.ok && !opsHubRes.skipped) {
          currentNotifications.opsHubSyncedAt = new Date().toISOString();
        } else if (!opsHubRes.ok) {
          errors.push(`opshub: ${opsHubRes.error || "webhook failed"}`);
        }
      } catch (err) {
        console.error("[Notifications] OpsHub sync exception:", err);
        errors.push(
          `opshub: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }

    currentNotifications.lastError =
      errors.length > 0 ? errors.join("; ") : null;
    currentNotifications.updatedAt = new Date().toISOString();

    await patchReservationInStore(id, {
      notifications: currentNotifications,
    });

    return {
      ok: true,
      id,
      persistedToFirestore: true,
      telegramSent: Boolean(currentNotifications.telegramSentAt),
      emailSent: Boolean(currentNotifications.receivedEmailSentAt),
      skippedDuplicateEmail,
      notifications: currentNotifications,
    };
  });
}

/**
 * Single source of truth for reservation status changes (admin panel & Telegram webhook):
 * - Atomically claims status transition in Cloud Firestore via Admin SDK transaction.
 * - Sends confirmation/rejection e-mail (Resend) and SMS (Zadarma) with mandatory `await`.
 * - Isolates channel failures so status persistence never breaks.
 */
export async function processReservationStatusChange(
  input: StatusChangeInput
): Promise<StatusChangeResult> {
  const id = input.id.trim();
  const targetStatus = input.status;
  const cleanReason = input.reason?.trim() || undefined;

  return withReservationLock(id, async () => {
    const reservationRef = adminDb.collection(RESERVATIONS_COLLECTION).doc(id);
    const claimTimeIso = new Date().toISOString();

    let txResult: {
      alreadyProcessed: boolean;
      sendEmail: boolean;
      sendSms: boolean;
      reservation: ReservationStoreItem;
      notifications: ReservationNotifications;
    };

    try {
      txResult = await adminDb.runTransaction(async (tx) => {
        const snap = await tx.get(reservationRef);
        const fsData = snap.exists
          ? (snap.data() as Record<string, unknown>)
          : null;

        const merged = mergeReservationData(
          id,
          fsData,
          input.fallbackReservation
        );
        const existingStatus = parseReservationStatus(fsData?.status);
        const existingNotifications = sanitizeNotifications(
          extractNotificationsFromFirestore(fsData)
        );

        const isSameTargetStatus =
          existingStatus === targetStatus &&
          existingNotifications.decisionStatus === targetStatus;

        if (isSameTargetStatus) {
          const needsEmail =
            isValidEmail(merged.email) &&
            !existingNotifications.decisionEmailSentAt;
          const needsSms =
            Boolean(normalizePhoneNumber(merged.phone)) &&
            isSmsEnabled() &&
            !existingNotifications.decisionSmsSentAt;

          if (!needsEmail && !needsSms) {
            return {
              alreadyProcessed: true,
              sendEmail: false,
              sendSms: false,
              reservation: merged,
              notifications: existingNotifications,
            };
          }

          const retryNotifications = sanitizeNotifications({
            ...existingNotifications,
            updatedAt: claimTimeIso,
          });

          tx.set(
            reservationRef,
            {
              status: targetStatus,
              updatedAt: claimTimeIso,
              notifications: retryNotifications,
            },
            { merge: true }
          );

          return {
            alreadyProcessed: false,
            sendEmail: needsEmail,
            sendSms: needsSms,
            reservation: merged,
            notifications: retryNotifications,
          };
        }

        const claimedNotifications = sanitizeNotifications({
          ...existingNotifications,
          decisionStatus: targetStatus,
          decisionEmailSentAt: null,
          decisionSmsSentAt: null,
          updatedAt: claimTimeIso,
        });

        const txWritePayload: Record<string, unknown> = {
          status: targetStatus,
          updatedAt: claimTimeIso,
          notifications: claimedNotifications,
        };

        if (cleanReason) {
          txWritePayload.rejectionReason = cleanReason;
        }

        if (!snap.exists) {
          txWritePayload.createdAt = claimTimeIso;
          if (merged.name) txWritePayload.name = merged.name;
          if (merged.phone) txWritePayload.phone = merged.phone;
          if (merged.email) txWritePayload.email = merged.email;
          if (merged.date) txWritePayload.date = merged.date;
          if (merged.time) txWritePayload.time = merged.time;
          if (merged.guests) txWritePayload.guests = merged.guests;
          if (merged.notes !== undefined) txWritePayload.notes = merged.notes;
        }

        tx.set(reservationRef, txWritePayload, { merge: true });

        return {
          alreadyProcessed: false,
          sendEmail: true,
          sendSms: true,
          reservation: merged,
          notifications: claimedNotifications,
        };
      });
    } catch (err) {
      console.error(
        `[Notifications] Firestore transaction failed for reservation ${id}:`,
        err
      );
      throw err;
    }

    const {
      alreadyProcessed,
      sendEmail: shouldSendEmail,
      sendSms: shouldSendSms,
      reservation,
      notifications: previousNotifications,
    } = txResult;

    if (alreadyProcessed) {
      console.info(
        `[Notifications] Skipping duplicate ${targetStatus} notifications for ${id} (source=${input.source})`
      );
      return {
        ok: true,
        id,
        status: targetStatus,
        skippedDuplicate: true,
        emailSent: false,
        smsSent: false,
        notifications: previousNotifications,
      };
    }

    const opsHubTask = async (): Promise<OpsHubWebhookResult> => {
      if (input.source === "opshub") {
        return { ok: true, skipped: true };
      }
      try {
        return await pushReservationStatusToOpsHub({
          id,
          status: targetStatus,
          reason: cleanReason,
        });
      } catch (err) {
        console.error("[Notifications] OpsHub status sync exception:", err);
        return {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        };
      }
    };

    if (!reservation.email && !reservation.phone) {
      const missingErr = "Missing reservation contact data";
      console.error(
        `[Notifications] ${missingErr} for ${id} (source=${input.source})`
      );
      const opsHubRes = await opsHubTask();
      const missingErrors = [missingErr];
      if (!opsHubRes.ok && !opsHubRes.skipped && opsHubRes.error) {
        missingErrors.push(`opshub: ${opsHubRes.error}`);
      }
      const missingNotifications = sanitizeNotifications({
        ...previousNotifications,
        decisionStatus: targetStatus,
        lastError: missingErrors.join("; "),
        updatedAt: new Date().toISOString(),
      });

      await patchReservationInStore(id, {
        status: targetStatus,
        notifications: missingNotifications,
      });

      return {
        ok: true,
        id,
        status: targetStatus,
        skippedDuplicate: false,
        emailSent: false,
        smsSent: false,
        notifications: missingNotifications,
      };
    }

    // Dispatch Email (Resend), SMS (Zadarma), and OpsHub status webhook concurrently with strict failure isolation
    const emailTask = async (): Promise<EmailSendResult> => {
      if (!shouldSendEmail) {
        return { ok: true, sent: false, skipped: true };
      }
      try {
        return await sendReservationEmail({
          to: reservation.email || "",
          name: reservation.name || "Gościu",
          date: reservation.date || "",
          time: reservation.time || "",
          guests: reservation.guests || "",
          notes: reservation.notes,
          reason: cleanReason || reservation.rejectionReason,
          status: targetStatus,
        });
      } catch (err) {
        console.error("[Notifications] Decision email exception:", err);
        return {
          ok: false,
          sent: false,
          error: err instanceof Error ? err.message : String(err),
        };
      }
    };

    const smsTask = async (): Promise<SmsSendResult> => {
      if (!shouldSendSms) {
        return { ok: true, sent: false, skipped: true };
      }
      try {
        return await sendReservationSms({
          phone: reservation.phone || "",
          date: reservation.date || "",
          time: reservation.time || "",
          guests: reservation.guests || "",
          status: targetStatus,
        });
      } catch (err) {
        console.error("[Notifications] Decision SMS exception:", err);
        return {
          ok: false,
          sent: false,
          error: err instanceof Error ? err.message : String(err),
        };
      }
    };

    const [emailRes, smsRes, opsHubRes] = await Promise.all([
      emailTask(),
      smsTask(),
      opsHubTask(),
    ]);

    const doneIso = new Date().toISOString();
    const errors: string[] = [];

    if (!emailRes.sent && !emailRes.skipped && emailRes.error) {
      errors.push(`email: ${emailRes.error}`);
    }
    if (!smsRes.sent && !smsRes.dryRun && !smsRes.skipped && smsRes.error) {
      errors.push(`sms: ${smsRes.error}`);
    }
    if (!opsHubRes.ok && !opsHubRes.skipped && opsHubRes.error) {
      errors.push(`opshub: ${opsHubRes.error}`);
    }

    const finalNotifications = sanitizeNotifications({
      ...previousNotifications,
      decisionStatus: targetStatus,
      decisionEmailSentAt: emailRes.sent
        ? doneIso
        : previousNotifications.decisionEmailSentAt ?? null,
      decisionSmsSentAt: smsRes.sent
        ? doneIso
        : previousNotifications.decisionSmsSentAt ?? null,
      lastError: errors.length > 0 ? errors.join("; ") : null,
      updatedAt: doneIso,
    });

    await patchReservationInStore(id, {
      status: targetStatus,
      updatedAt: doneIso,
      notifications: finalNotifications,
    });

    return {
      ok: true,
      id,
      status: targetStatus,
      skippedDuplicate: false,
      emailSent: emailRes.sent,
      smsSent: smsRes.sent,
      smsDryRun: Boolean(smsRes.dryRun),
      notifications: finalNotifications,
    };
  });
}
