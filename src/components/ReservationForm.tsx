"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { analytics } from "@/lib/analytics";
import {
  buildReservationDayOption,
  expandOpeningHoursToWeek,
  formatPolishMonthYear,
  getNextWarsawDays,
  getReservationTimeSlotsForDay,
  getWarsawNow,
  type OpeningHourSlot,
  type ReservationDayOption,
} from "@/lib/opening-hours";
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";

const GUEST_TILES = ["1", "2", "3", "4", "5", "6", "7", "8", "9+"] as const;
type GuestTile = (typeof GUEST_TILES)[number];

const CALENDAR_WEEKDAYS = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"] as const;

function formatGuestCount(tile: GuestTile): string {
  if (tile === "1") return "1 osoba";
  if (tile === "2" || tile === "3" || tile === "4") return `${tile} osoby`;
  if (tile === "9+") return "9+ osób";
  return `${tile} osób`;
}

function parseSlotMinutes(slot: string): number {
  const [h, m] = slot.split(":").map(Number);
  return h * 60 + m;
}

function createReservationId(): string {
  return `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

function saveReservationToLocalStorage(
  docData: Record<string, unknown>
): string {
  const id =
    typeof docData.id === "string" && docData.id
      ? docData.id
      : `local_${Date.now()}`;
  try {
    const raw = localStorage.getItem("poleczka_reservations") || "[]";
    const parsed: unknown = JSON.parse(raw);
    const existing = Array.isArray(parsed)
      ? (parsed as Array<Record<string, unknown>>)
      : [];
    const newEntry: Record<string, unknown> = {
      ...docData,
      id,
      createdAt: new Date().toISOString(),
    };
    existing.unshift(newEntry);
    localStorage.setItem("poleczka_reservations", JSON.stringify(existing));
  } catch {
    // localStorage not available
  }
  return id;
}

const step2Schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Imię i nazwisko musi mieć co najmniej 2 znaki"),
  phone: z
    .string()
    .trim()
    .refine((val) => {
      const digits = val.replace(/[\s\-–—().+/]/g, "");
      return /^\d+$/.test(digits) && digits.length >= 9 && digits.length <= 15;
    }, "Podaj prawidłowy numer telefonu (9–15 cyfr)"),
  email: z.string().trim().email("Podaj prawidłowy adres e-mail"),
  notes: z.string().optional(),
});

type Step2FormValues = z.infer<typeof step2Schema>;

interface SubmittedSummary {
  name: string;
  phone: string;
  email: string;
  guestsLabel: string;
  fullPolishDate: string;
  time: string;
}

export function ReservationForm({
  openingHours,
  venuePhone = "+48 71 880 87 08",
  venuePhoneClean = "+48718808708",
  onStepChange,
  onClose,
}: {
  openingHours?: OpeningHourSlot[];
  venuePhone?: string;
  venuePhoneClean?: string;
  onStepChange?: (step: 1 | 2, isCompleted: boolean) => void;
  onClose?: () => void;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [guestTile, setGuestTile] = useState<GuestTile>("2");
  const [warsawNow] = useState(() => getWarsawNow());
  const quickDays = useMemo(
    () => getNextWarsawDays(6, openingHours),
    [openingHours]
  );
  const weekSchedule = useMemo(
    () => expandOpeningHoursToWeek(openingHours),
    [openingHours]
  );
  const closedWeekdaysNote = useMemo(() => {
    const closed = weekSchedule.filter((d) => d.closed).map((d) => d.name);
    if (closed.length === 0) return null;
    return `${closed.join(", ")} - nieczynne`;
  }, [weekSchedule]);

  const [selectedDay, setSelectedDay] = useState<ReservationDayOption | null>(
    null
  );
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [calYear, setCalYear] = useState<number>(() => warsawNow.year);
  const [calMonth0, setCalMonth0] = useState<number>(() => warsawNow.month - 1);
  const [step1Error, setStep1Error] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(null);

  useEffect(() => {
    onStepChange?.(step, Boolean(submittedSummary));
  }, [step, submittedSummary, onStepChange]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Step2FormValues>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      notes: "",
    },
  });

  const warsawMinutesNow = warsawNow.totalMinutes;

  const availableSlots = useMemo(
    () => (selectedDay ? getReservationTimeSlotsForDay(selectedDay) : []),
    [selectedDay]
  );

  const isSlotDisabled = (slot: string): boolean => {
    if (!selectedDay) return true;
    if (!selectedDay.isToday) return false;
    return parseSlotMinutes(slot) < warsawMinutesNow + 30;
  };

  const handleSelectDay = (day: ReservationDayOption) => {
    if (day.isClosed) return;
    setSelectedDay(day);
    setStep1Error(null);
    const nextSlots = getReservationTimeSlotsForDay(day);
    if (
      selectedTime &&
      (!nextSlots.includes(selectedTime) ||
        (day.isToday && parseSlotMinutes(selectedTime) < warsawMinutesNow + 30))
    ) {
      setSelectedTime("");
    }
  };

  const handleSelectCalendarDate = (isoDate: string) => {
    const option = buildReservationDayOption(isoDate, openingHours);
    if (option.isClosed) return;
    handleSelectDay(option);
    setShowCalendar(false);
  };

  const isSelectedCustomDate = Boolean(
    selectedDay && !quickDays.some((d) => d.isoDate === selectedDay.isoDate)
  );

  const monthOffset =
    (calYear - warsawNow.year) * 12 + (calMonth0 - (warsawNow.month - 1));

  const calendarCells = useMemo(() => {
    const firstDowMon0 =
      (new Date(Date.UTC(calYear, calMonth0, 1, 12, 0, 0)).getUTCDay() + 6) % 7;
    const daysInMonth = new Date(
      Date.UTC(calYear, calMonth0 + 1, 0, 12, 0, 0)
    ).getUTCDate();

    const cells: Array<{
      isoDate: string;
      dayNum: number;
      isPast: boolean;
      isClosed: boolean;
      isToday: boolean;
    } | null> = [];

    for (let i = 0; i < firstDowMon0; i++) {
      cells.push(null);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const isoDate = `${calYear}-${String(calMonth0 + 1).padStart(
        2,
        "0"
      )}-${String(d).padStart(2, "0")}`;
      const dayIndex = new Date(
        Date.UTC(calYear, calMonth0, d, 12, 0, 0)
      ).getUTCDay();
      const schedule =
        weekSchedule.find((item) => item.dayIndex === dayIndex) ??
        weekSchedule[0];

      cells.push({
        isoDate,
        dayNum: d,
        isPast: isoDate < warsawNow.isoDate,
        isClosed: schedule.closed,
        isToday: isoDate === warsawNow.isoDate,
      });
    }

    return cells;
  }, [calYear, calMonth0, weekSchedule, warsawNow.isoDate]);

  const handlePrevMonth = () => {
    if (monthOffset <= 0) return;
    if (calMonth0 === 0) {
      setCalYear((y) => y - 1);
      setCalMonth0(11);
    } else {
      setCalMonth0((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (monthOffset >= 6) return;
    if (calMonth0 === 11) {
      setCalYear((y) => y + 1);
      setCalMonth0(0);
    } else {
      setCalMonth0((m) => m + 1);
    }
  };

  const handleGoToStep2 = () => {
    if (!selectedDay) {
      setStep1Error("Wybierz dzień rezerwacji.");
      return;
    }
    if (!selectedTime) {
      setStep1Error("Wybierz godzinę wizyty.");
      return;
    }
    setStep1Error(null);
    setStep(2);
  };

  const onSubmit = async (values: Step2FormValues) => {
    if (!selectedDay || !selectedTime) {
      setStep(1);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const guestsLabel = formatGuestCount(guestTile);

    const docData = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      date: selectedDay.isoDate,
      time: selectedTime,
      guests: guestsLabel,
      notes: values.notes?.trim() || "",
      status: "pending",
    };

    const reservationId = createReservationId();
    let persistedOnServer = false;

    // 1. Trigger server-side endpoint first (persists reservation, notifies Telegram & sends pending email)
    try {
      const apiRes = await fetch("/api/reservations/notify-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: reservationId, ...docData }),
      });
      if (apiRes.ok) {
        const apiJson = (await apiRes.json()) as {
          persistedToFirestore?: boolean;
        };
        persistedOnServer = Boolean(apiJson?.persistedToFirestore);
      }
    } catch (err) {
      console.error("Failed to trigger reservation notification API:", err);
    }

    // 2. Fallback to client-side Firestore write (with merge: true) only if server persistence failed
    if (!persistedOnServer) {
      let timeoutId: ReturnType<typeof setTimeout> | undefined;
      try {
        const timeout = new Promise<never>((_, reject) => {
          timeoutId = setTimeout(
            () => reject(new Error("Firebase timeout")),
            3000
          );
        });
        await Promise.race([
          setDoc(
            doc(db, "reservations", reservationId),
            {
              ...docData,
              createdAt: serverTimestamp(),
            },
            { merge: true }
          ),
          timeout,
        ]);
      } catch (err: unknown) {
        console.warn(
          "Client Firestore write fallback:",
          err instanceof Error ? err.message : err
        );
        saveReservationToLocalStorage({ ...docData, id: reservationId });
      } finally {
        if (timeoutId !== undefined) {
          clearTimeout(timeoutId);
        }
      }
    }

    analytics.reservationSuccess({ guests: docData.guests });
    setSubmittedSummary({
      name: docData.name,
      phone: docData.phone,
      email: docData.email,
      guestsLabel,
      fullPolishDate: selectedDay.fullPolishDate,
      time: selectedTime,
    });
    setIsSubmitting(false);
  };

  const handleReset = () => {
    reset();
    setSubmittedSummary(null);
    setSelectedDay(null);
    setSelectedTime("");
    setShowCalendar(false);
    setGuestTile("2");
    setStep(1);
    setStep1Error(null);
    setSubmitError(null);
  };

  if (submittedSummary) {
    return (
      <div className="space-y-6 py-2">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[var(--brand-primary)] text-[#FFFCF5]">
            <Check className="h-4 w-4" strokeWidth={2} />
          </span>
          <div>
            <h3 className="font-heading text-2xl font-medium leading-[1.15] text-[var(--text-ink)]">
              Prośba o stolik została wysłana
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              Dziękujemy,{" "}
              <span className="font-medium text-[var(--text-ink)]">
                {submittedSummary.name}
              </span>
              . Zgłoszenie trafiło do naszego zespołu - po zatwierdzeniu
              prześlemy potwierdzenie na podany adres e-mail oraz SMS-em.
            </p>
          </div>
        </div>

        <dl className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--text-muted)]">Termin</dt>
            <dd className="font-medium tabular-nums text-[var(--text-ink)]">
              {submittedSummary.fullPolishDate}, {submittedSummary.time}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--text-muted)]">Liczba osób</dt>
            <dd className="font-medium tabular-nums text-[var(--text-ink)]">
              {submittedSummary.guestsLabel}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--text-muted)]">Telefon</dt>
            <dd className="font-medium tabular-nums text-[var(--text-ink)]">
              {submittedSummary.phone}
            </dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[var(--text-muted)]">E-mail</dt>
            <dd className="font-medium text-[var(--text-ink)]">
              {submittedSummary.email}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-[4px] border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] cursor-pointer"
          >
            Złóż kolejną rezerwację
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-[4px] bg-[var(--brand-primary)] px-5 py-2 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
            >
              Zamknij
            </button>
          )}
        </div>
      </div>
    );
  }

  const allSlotsTodayPassed =
    Boolean(selectedDay?.isToday) &&
    availableSlots.length > 0 &&
    availableSlots.every((slot) => isSlotDisabled(slot));

  return (
    <div>
      {step === 1 ? (
        <div className="space-y-4">
          {/* Warm editorial info-box */}
          <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Formularz jest prośbą o rezerwację stolika - po weryfikacji
            dostępności potwierdzimy termin e-mailem oraz SMS-em.
          </div>

          {/* Guests selector */}
          <div>
            <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Ile osób?
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5">
              {GUEST_TILES.map((tile) => {
                const isActive = guestTile === tile;
                return (
                  <button
                    key={tile}
                    type="button"
                    onClick={() => setGuestTile(tile)}
                    aria-pressed={isActive}
                    className={`h-10 rounded-[4px] border text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                      isActive
                        ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#FFFCF5]"
                        : "border-[var(--border-strong)] bg-white text-[var(--text-ink)] hover:border-[var(--text-ink)]"
                    }`}
                  >
                    {tile}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick 6-day picker + Calendar toggle for later dates */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Kiedy?
              </p>
              <button
                type="button"
                onClick={() => setShowCalendar((prev) => !prev)}
                aria-expanded={showCalendar}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--brand-primary)] underline underline-offset-4 decoration-[var(--brand-primary)]/40 hover:text-[var(--brand-primary-hover)] cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                {showCalendar ? "Ukryj kalendarz" : "Kalendarz"}
              </button>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
              {quickDays.map((day) => {
                const isSelected = selectedDay?.isoDate === day.isoDate;
                return (
                  <button
                    key={day.isoDate}
                    type="button"
                    disabled={day.isClosed}
                    onClick={() => {
                      handleSelectDay(day);
                      setShowCalendar(false);
                    }}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-center justify-center rounded-[4px] border px-1.5 py-2 text-center transition-colors ${
                      day.isClosed
                        ? "border-[var(--border-hairline)] bg-[#F5F2EC] text-[#B5ACA5] cursor-not-allowed"
                        : isSelected
                        ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#FFFCF5] cursor-pointer"
                        : "border-[var(--border-strong)] bg-white text-[var(--text-ink)] hover:border-[var(--text-ink)] cursor-pointer"
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      {day.weekdayShort}
                    </span>
                    <span className="mt-0.5 text-sm font-semibold tabular-nums leading-tight">
                      {day.dayNum}
                    </span>
                    <span
                      className={`text-[10px] leading-tight ${
                        day.isClosed ? "text-[#A79E97]" : "opacity-80"
                      }`}
                    >
                      {day.isClosed ? "nieczynne" : day.monthShort}
                    </span>
                  </button>
                );
              })}

              {/* 7th tile: Other date / Custom date from calendar */}
              <button
                type="button"
                onClick={() => setShowCalendar((prev) => !prev)}
                aria-expanded={showCalendar}
                aria-pressed={isSelectedCustomDate}
                className={`flex flex-col items-center justify-center rounded-[4px] border px-1.5 py-2 text-center transition-colors cursor-pointer ${
                  isSelectedCustomDate
                    ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#FFFCF5]"
                    : showCalendar
                    ? "border-[var(--text-ink)] bg-[var(--bg-subtle)] text-[var(--text-ink)]"
                    : "border-[var(--border-strong)] bg-white text-[var(--text-ink)] hover:border-[var(--text-ink)]"
                }`}
              >
                {isSelectedCustomDate && selectedDay ? (
                  <>
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      {selectedDay.weekdayShort}
                    </span>
                    <span className="mt-0.5 text-sm font-semibold tabular-nums leading-tight">
                      {selectedDay.dayNum}
                    </span>
                    <span className="text-[10px] leading-tight opacity-80">
                      {selectedDay.monthShort}
                    </span>
                  </>
                ) : (
                  <>
                    <Calendar
                      className="h-3.5 w-3.5 opacity-80"
                      strokeWidth={1.5}
                    />
                    <span className="mt-1 text-[11px] font-medium leading-tight">
                      Inna data
                    </span>
                  </>
                )}
              </button>
            </div>

            {showCalendar && (
              <div className="mt-3 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
                <div className="mb-2.5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={monthOffset <= 0}
                    aria-label="Poprzedni miesiąc"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-white text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>

                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-ink)]">
                    {formatPolishMonthYear(calYear, calMonth0)}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextMonth}
                    disabled={monthOffset >= 6}
                    aria-label="Następny miesiąc"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[var(--border-strong)] bg-white text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center mb-1">
                  {CALENDAR_WEEKDAYS.map((wd) => (
                    <span
                      key={wd}
                      className="py-1 text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      {wd}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarCells.map((cell, idx) => {
                    if (!cell) {
                      return <div key={`empty-${idx}`} className="h-8" />;
                    }
                    const disabled = cell.isPast || cell.isClosed;
                    const isSelected = selectedDay?.isoDate === cell.isoDate;
                    return (
                      <button
                        key={cell.isoDate}
                        type="button"
                        disabled={disabled}
                        onClick={() => handleSelectCalendarDate(cell.isoDate)}
                        aria-label={cell.isoDate}
                        aria-pressed={isSelected}
                        className={`relative flex h-8 items-center justify-center rounded-[4px] border text-xs tabular-nums transition-colors ${
                          disabled
                            ? `border-transparent bg-transparent text-[#B5ACA5] cursor-not-allowed ${
                                cell.isClosed && !cell.isPast
                                  ? "line-through"
                                  : ""
                              }`
                            : isSelected
                            ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] font-semibold text-[#FFFCF5] cursor-pointer"
                            : "border-[var(--border-hairline)] bg-white font-medium text-[var(--text-ink)] hover:border-[var(--text-ink)] cursor-pointer"
                        }`}
                      >
                        {cell.dayNum}
                        {cell.isToday && !isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[var(--brand-primary)]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {closedWeekdaysNote && (
                  <p className="mt-2.5 border-t border-[var(--border-hairline)] pt-2 text-[11px] text-[var(--text-muted)]">
                    {closedWeekdaysNote}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Dynamic single-list time slot selector */}
          <div>
            <div className="mb-2.5 flex items-baseline justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Godzina
              </p>
              {selectedDay && !selectedDay.isClosed && (
                <span className="text-[11px] tabular-nums text-[var(--text-muted)]">
                  czynne {selectedDay.hoursLabel}
                </span>
              )}
            </div>

            {!selectedDay ? (
              <p className="text-xs text-[var(--text-muted)]">
                Najpierw wybierz dzień.
              </p>
            ) : availableSlots.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                W wybranym dniu lokal jest nieczynny. Wybierz inny dzień.
              </p>
            ) : allSlotsTodayPassed ? (
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                Dzisiejsze godziny rezerwacji online już minęły - wybierz
                kolejny dzień albo zadzwoń do lokalu pod numer{" "}
                <a
                  href={`tel:${venuePhoneClean}`}
                  className="font-medium tabular-nums text-[var(--text-ink)] underline"
                >
                  {venuePhone}
                </a>
                .
              </p>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5">
                {availableSlots.map((slot) => {
                  const disabled = isSlotDisabled(slot);
                  const isActive = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setSelectedTime(slot);
                        setStep1Error(null);
                      }}
                      aria-pressed={isActive}
                      className={`h-9 rounded-[4px] border text-xs font-medium tabular-nums transition-colors ${
                        disabled
                          ? "border-[var(--border-hairline)] bg-[#F5F2EC] text-[#B5ACA5] cursor-not-allowed"
                          : isActive
                          ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#FFFCF5] cursor-pointer"
                          : "border-[var(--border-strong)] bg-white text-[var(--text-ink)] hover:border-[var(--text-ink)] cursor-pointer"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {step1Error && (
            <p className="text-xs font-medium text-[#B42318]" role="alert">
              {step1Error}
            </p>
          )}

          {/* Step 1 bottom bar */}
          <div className="flex items-center justify-end border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={handleGoToStep2}
              className="rounded-[4px] bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] cursor-pointer"
            >
              Dalej
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          {/* Compact summary bar */}
          <div className="flex items-center justify-between gap-3 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-ink)]">
            <span className="font-medium tabular-nums">
              {formatGuestCount(guestTile)}, {selectedDay?.fullPolishDate},{" "}
              {selectedTime}
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="shrink-0 text-xs font-medium text-[var(--brand-primary)] underline underline-offset-4 hover:text-[var(--brand-primary-hover)] cursor-pointer"
            >
              Zmień
            </button>
          </div>

          {submitError && (
            <div className="flex items-center gap-2.5 rounded-[4px] border border-[#B42318]/30 bg-[#B42318]/5 p-3 text-xs text-[#B42318]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Guest fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="res-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-ink)]"
              >
                Imię i nazwisko <span className="text-[var(--brand-primary)]">*</span>
              </label>
              <input
                id="res-name"
                type="text"
                autoComplete="name"
                placeholder="np. Anna Kowalska"
                {...register("name")}
                className={`h-10 w-full rounded-[4px] border bg-white px-3 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--text-ink)] focus:outline-none ${
                  errors.name
                    ? "border-[#B42318]"
                    : "border-[var(--border-strong)]"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[#B42318]">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="res-phone"
                className="mb-1.5 block text-xs font-medium text-[var(--text-ink)]"
              >
                Telefon <span className="text-[var(--brand-primary)]">*</span>
              </label>
              <input
                id="res-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+48 600 111 222"
                {...register("phone")}
                className={`h-10 w-full rounded-[4px] border bg-white px-3 text-sm tabular-nums text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--text-ink)] focus:outline-none ${
                  errors.phone
                    ? "border-[#B42318]"
                    : "border-[var(--border-strong)]"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[#B42318]">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="res-email"
              className="mb-1.5 block text-xs font-medium text-[var(--text-ink)]"
            >
              E-mail <span className="text-[var(--brand-primary)]">*</span>
            </label>
            <input
              id="res-email"
              type="email"
              autoComplete="email"
              placeholder="anna.kowalska@domena.pl"
              {...register("email")}
              className={`h-10 w-full rounded-[4px] border bg-white px-3 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--text-ink)] focus:outline-none ${
                errors.email
                  ? "border-[#B42318]"
                  : "border-[var(--border-strong)]"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[#B42318]">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="res-notes"
              className="mb-1.5 block text-xs font-medium text-[var(--text-ink)]"
            >
              Uwagi{" "}
              <span className="font-normal text-[var(--text-muted)]">
                (alergie, krzesełko dla dziecka)
              </span>
            </label>
            <textarea
              id="res-notes"
              rows={3}
              placeholder="Np. alergia na orzechy, krzesełko dla dziecka..."
              {...register("notes")}
              className="w-full rounded-[4px] border border-[var(--border-strong)] bg-white px-3 py-2 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--text-ink)] focus:outline-none"
            />
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            Administratorem danych jest BWS GASTRO sp. z o.o. (Bistro Poleczka).
            Szczegóły przetwarzania znajdziesz w{" "}
            <a
              href="/polityka-prywatnosci"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--text-ink)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--brand-primary)]"
            >
              Polityce prywatności
            </a>
            .
          </p>

          {/* Step 2 bottom bar */}
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-[4px] border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] cursor-pointer"
            >
              Wstecz
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[var(--brand-primary-hover)] disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Wysyłanie...
                </>
              ) : (
                "Wyślij prośbę o rezerwację"
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
