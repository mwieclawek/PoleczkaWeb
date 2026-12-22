export interface OpeningHourSlot {
  days: string;
  hours: string;
  /** Optional YYYY-MM-DD override (e.g. holiday / special hours from Google Places currentOpeningHours) */
  date?: string;
}

export interface DaySchedule {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  dayIndex: number;
  name: string;
  shortName: string;
  accusativePrep: string;
  closed: boolean;
  openMinutes?: number;
  closeMinutes?: number;
  openLabel?: string;
  closeLabel?: string;
  hoursLabel: string;
  /** True when this day's hours come from a specific-date holiday/special override */
  isSpecialHours?: boolean;
}

export interface OpeningStatus {
  isOpen: boolean;
  label: string;
  todayDayIndex: number;
  todayMinutes: number;
}

export interface WarsawDateParts {
  year: number;
  month: number;
  day: number;
  dayIndex: number;
  hour: number;
  minute: number;
  totalMinutes: number;
  isoDate: string;
}

export interface ReservationDayOption {
  isoDate: string;
  dayIndex: number;
  weekdayShort: string;
  dayNum: number;
  monthShort: string;
  fullPolishDate: string;
  isClosed: boolean;
  isToday: boolean;
  openMinutes?: number;
  closeMinutes?: number;
  hoursLabel: string;
}

export const DEFAULT_OPENING_HOURS: OpeningHourSlot[] = [
  { days: "Poniedziałek", hours: "Nieczynne" },
  { days: "Wtorek – Czwartek", hours: "12:00 – 20:00" },
  { days: "Piątek – Sobota", hours: "12:00 – 21:00" },
  { days: "Niedziela", hours: "12:00 – 20:00" },
];

const WEEKDAY_META: Array<{
  dayIndex: number;
  name: string;
  shortName: string;
  accusativePrep: string;
  aliases: string[];
}> = [
  {
    dayIndex: 1,
    name: "Poniedziałek",
    shortName: "pon.",
    accusativePrep: "w poniedziałek",
    aliases: ["poniedzialek", "pon"],
  },
  {
    dayIndex: 2,
    name: "Wtorek",
    shortName: "wt.",
    accusativePrep: "we wtorek",
    aliases: ["wtorek", "wt"],
  },
  {
    dayIndex: 3,
    name: "Środa",
    shortName: "śr.",
    accusativePrep: "w środę",
    aliases: ["sroda", "srode", "sr"],
  },
  {
    dayIndex: 4,
    name: "Czwartek",
    shortName: "czw.",
    accusativePrep: "w czwartek",
    aliases: ["czwartek", "czw"],
  },
  {
    dayIndex: 5,
    name: "Piątek",
    shortName: "pt.",
    accusativePrep: "w piątek",
    aliases: ["piatek", "pt"],
  },
  {
    dayIndex: 6,
    name: "Sobota",
    shortName: "sob.",
    accusativePrep: "w sobotę",
    aliases: ["sobota", "sobote", "sob"],
  },
  {
    dayIndex: 0,
    name: "Niedziela",
    shortName: "niedz.",
    accusativePrep: "w niedzielę",
    aliases: ["niedziela", "niedziele", "nd", "ndz"],
  },
];

const MONTHS_SHORT = [
  "sty",
  "lut",
  "mar",
  "kwi",
  "maj",
  "cze",
  "lip",
  "sie",
  "wrz",
  "paź",
  "lis",
  "gru",
];

const MONTHS_GENITIVE = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
];

const EN_WEEKDAY_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function stripDiacritics(str: string): string {
  return str
    .toLowerCase()
    .replace(/ą/g, "a")
    .replace(/ć/g, "c")
    .replace(/ę/g, "e")
    .replace(/ł/g, "l")
    .replace(/ń/g, "n")
    .replace(/ó/g, "o")
    .replace(/ś/g, "s")
    .replace(/ż/g, "z")
    .replace(/ź/g, "z");
}

function matchDayPosition(token: string): number | null {
  const clean = stripDiacritics(token).replace(/[^a-z]/g, "");
  if (!clean) return null;
  for (let i = 0; i < WEEKDAY_META.length; i++) {
    if (WEEKDAY_META[i].aliases.some((alias) => clean.startsWith(alias))) {
      return i;
    }
  }
  return null;
}

function parseHoursRange(hoursText: string): {
  closed: boolean;
  openMinutes?: number;
  closeMinutes?: number;
  openLabel?: string;
  closeLabel?: string;
  hoursLabel: string;
} {
  const trimmed = hoursText.trim();
  const normalized = stripDiacritics(trimmed);
  if (
    !trimmed ||
    normalized.includes("nieczynne") ||
    normalized.includes("zamkniete")
  ) {
    return {
      closed: true,
      hoursLabel: "Nieczynne",
    };
  }

  const matches = trimmed.match(/(\d{1,2})[:.](\d{2})/g);
  if (!matches || matches.length < 2) {
    return {
      closed: false,
      openMinutes: 12 * 60,
      closeMinutes: 20 * 60,
      openLabel: "12:00",
      closeLabel: "20:00",
      hoursLabel: trimmed,
    };
  }

  const parseTime = (t: string) => {
    const [hStr, mStr] = t.split(/[:.]/);
    const h = Number(hStr);
    const m = Number(mStr);
    const label = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    return { minutes: h * 60 + m, label };
  };

  const open = parseTime(matches[0]);
  const close = parseTime(matches[1]);

  return {
    closed: false,
    openMinutes: open.minutes,
    closeMinutes: close.minutes,
    openLabel: open.label,
    closeLabel: close.label,
    hoursLabel: `${open.label} – ${close.label}`,
  };
}

function buildDateOverrideMap(
  slots?: OpeningHourSlot[] | null
): Map<string, string> {
  const map = new Map<string, string>();
  if (!slots) return map;
  for (const slot of slots) {
    if (slot?.date && /^\d{4}-\d{2}-\d{2}$/.test(slot.date)) {
      map.set(slot.date, slot.hours || "");
    }
  }
  return map;
}

/**
 * Expands regular openingHours entries (ignoring date-specific overrides)
 * into a 7-day Monday-to-Sunday base schedule.
 */
function expandRegularOpeningHoursToWeek(
  slots?: OpeningHourSlot[] | null
): DaySchedule[] {
  const regularSlots = slots?.filter((s) => s && !s.date) ?? [];
  const source =
    regularSlots.length > 0 ? regularSlots : DEFAULT_OPENING_HOURS;

  const schedule: DaySchedule[] = WEEKDAY_META.map((meta) => ({
    dayIndex: meta.dayIndex,
    name: meta.name,
    shortName: meta.shortName,
    accusativePrep: meta.accusativePrep,
    closed: meta.dayIndex === 1,
    openMinutes: meta.dayIndex === 1 ? undefined : 12 * 60,
    closeMinutes: meta.dayIndex === 1 ? undefined : 20 * 60,
    openLabel: meta.dayIndex === 1 ? undefined : "12:00",
    closeLabel: meta.dayIndex === 1 ? undefined : "20:00",
    hoursLabel: meta.dayIndex === 1 ? "Nieczynne" : "12:00 – 20:00",
  }));

  for (const slot of source) {
    if (!slot?.days) continue;
    const parsedHours = parseHoursRange(slot.hours || "");
    const rangeParts = slot.days.split(/\s*[–—-]\s*/);

    if (rangeParts.length === 2) {
      const startPos = matchDayPosition(rangeParts[0]);
      const endPos = matchDayPosition(rangeParts[1]);
      if (startPos !== null && endPos !== null) {
        let pos = startPos;
        for (let guard = 0; guard < 7; guard++) {
          schedule[pos] = {
            ...schedule[pos],
            ...parsedHours,
          };
          if (pos === endPos) break;
          pos = (pos + 1) % 7;
        }
        continue;
      }
    }

    const commaParts = slot.days.split(/\s*,\s*/);
    for (const part of commaParts) {
      const pos = matchDayPosition(part);
      if (pos !== null) {
        schedule[pos] = {
          ...schedule[pos],
          ...parsedHours,
        };
      }
    }
  }

  return schedule;
}

/**
 * Expands openingHours entries into a 7-day Monday-to-Sunday schedule for the
 * current 7-day window (overlaying any specific-date holiday overrides from today..today+6).
 */
export function expandOpeningHoursToWeek(
  slots?: OpeningHourSlot[] | null,
  now: Date = new Date()
): DaySchedule[] {
  const schedule = expandRegularOpeningHoursToWeek(slots);
  const overrides = buildDateOverrideMap(slots);
  if (overrides.size === 0) return schedule;

  const warsaw = getWarsawNow(now);
  const baseUtcNoon = Date.UTC(warsaw.year, warsaw.month - 1, warsaw.day, 12, 0, 0);

  for (let i = 0; i < 7; i++) {
    const d = new Date(baseUtcNoon + i * 86_400_000);
    const isoDate = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getUTCDate()).padStart(2, "0")}`;
    const overrideHours = overrides.get(isoDate);
    if (overrideHours === undefined) continue;

    const dayIndex = d.getUTCDay();
    const pos = schedule.findIndex((item) => item.dayIndex === dayIndex);
    if (pos >= 0) {
      const parsed = parseHoursRange(overrideHours);
      schedule[pos] = {
        ...schedule[pos],
        closed: parsed.closed,
        openMinutes: parsed.openMinutes,
        closeMinutes: parsed.closeMinutes,
        openLabel: parsed.openLabel,
        closeLabel: parsed.closeLabel,
        hoursLabel: parsed.hoursLabel,
        isSpecialHours: true,
      };
    }
  }

  return schedule;
}

/**
 * Resolves the schedule for a specific calendar date (YYYY-MM-DD),
 * applying any date-specific holiday override if present, or regular weekly hours otherwise.
 */
export function getScheduleForDate(
  isoDate: string,
  slots?: OpeningHourSlot[] | null
): DaySchedule {
  const regularWeek = expandRegularOpeningHoursToWeek(slots);
  const parts = isoDate.split("-").map(Number);
  const d = new Date(Date.UTC(parts[0] || 2026, (parts[1] || 1) - 1, parts[2] || 1, 12, 0, 0));
  const dayIndex = d.getUTCDay();
  const base = regularWeek.find((item) => item.dayIndex === dayIndex) ?? regularWeek[0];

  const overrides = buildDateOverrideMap(slots);
  const overrideHours = overrides.get(isoDate);
  if (overrideHours === undefined) {
    return base;
  }

  const parsed = parseHoursRange(overrideHours);
  return {
    ...base,
    closed: parsed.closed,
    openMinutes: parsed.openMinutes,
    closeMinutes: parsed.closeMinutes,
    openLabel: parsed.openLabel,
    closeLabel: parsed.closeLabel,
    hoursLabel: parsed.hoursLabel,
    isSpecialHours: true,
  };
}

export function getClosedWeekdays(
  slots?: OpeningHourSlot[] | null
): Set<number> {
  const week = expandOpeningHoursToWeek(slots);
  return new Set(week.filter((d) => d.closed).map((d) => d.dayIndex));
}

export function getWarsawNow(now: Date = new Date()): WarsawDateParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const lookup = (type: string) =>
    parts.find((p) => p.type === type)?.value || "";

  const year = Number(lookup("year"));
  const month = Number(lookup("month"));
  const day = Number(lookup("day"));
  const rawHour = Number(lookup("hour"));
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(lookup("minute"));
  const weekdayStr = lookup("weekday");
  const dayIndex = EN_WEEKDAY_TO_INDEX[weekdayStr] ?? 1;

  return {
    year,
    month,
    day,
    dayIndex,
    hour,
    minute,
    totalMinutes: hour * 60 + minute,
    isoDate: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  };
}

/**
 * Computes real-time open/closed status in Europe/Warsaw timezone.
 */
export function getOpeningStatus(
  slots?: OpeningHourSlot[] | null,
  now: Date = new Date()
): OpeningStatus {
  const warsaw = getWarsawNow(now);
  const today = getScheduleForDate(warsaw.isoDate, slots);

  if (
    !today.closed &&
    today.openMinutes !== undefined &&
    today.closeMinutes !== undefined &&
    warsaw.totalMinutes >= today.openMinutes &&
    warsaw.totalMinutes < today.closeMinutes
  ) {
    return {
      isOpen: true,
      label: `Otwarte do ${today.closeLabel}`,
      todayDayIndex: warsaw.dayIndex,
      todayMinutes: warsaw.totalMinutes,
    };
  }

  if (
    !today.closed &&
    today.openMinutes !== undefined &&
    warsaw.totalMinutes < today.openMinutes
  ) {
    return {
      isOpen: false,
      label: `Otwieramy dziś o ${today.openLabel}`,
      todayDayIndex: warsaw.dayIndex,
      todayMinutes: warsaw.totalMinutes,
    };
  }

  const baseUtcNoon = Date.UTC(warsaw.year, warsaw.month - 1, warsaw.day, 12, 0, 0);
  for (let offset = 1; offset <= 14; offset++) {
    const d = new Date(baseUtcNoon + offset * 86_400_000);
    const nextIso = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getUTCDate()).padStart(2, "0")}`;
    const nextDay = getScheduleForDate(nextIso, slots);
    if (!nextDay.closed && nextDay.openLabel) {
      return {
        isOpen: false,
        label: `Otwieramy ${nextDay.accusativePrep} o ${nextDay.openLabel}`,
        todayDayIndex: warsaw.dayIndex,
        todayMinutes: warsaw.totalMinutes,
      };
    }
  }

  return {
    isOpen: false,
    label: "Sprawdź godziny otwarcia",
    todayDayIndex: warsaw.dayIndex,
    todayMinutes: warsaw.totalMinutes,
  };
}

const MONTHS_NOMINATIVE = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

/**
 * Formats e.g. "Grudzień 2026" for the reservation calendar header.
 */
export function formatPolishMonthYear(year: number, monthIndex0: number): string {
  const safeIndex = ((monthIndex0 % 12) + 12) % 12;
  return `${MONTHS_NOMINATIVE[safeIndex]} ${year}`;
}

/**
 * Builds a single ReservationDayOption from a YYYY-MM-DD date string using
 * Europe/Warsaw opening hours (expanded from Sanity CMS).
 */
export function buildReservationDayOption(
  isoDate: string,
  slots?: OpeningHourSlot[] | null,
  now: Date = new Date()
): ReservationDayOption {
  const warsaw = getWarsawNow(now);
  const parts = isoDate.split("-").map(Number);
  const year = parts[0] || warsaw.year;
  const month = parts[1] || warsaw.month;
  const dayNum = parts[2] || warsaw.day;

  const normalizedIso = `${year}-${String(month).padStart(2, "0")}-${String(
    dayNum
  ).padStart(2, "0")}`;
  const schedule = getScheduleForDate(normalizedIso, slots);
  const isSameYear = year === warsaw.year;

  return {
    isoDate: normalizedIso,
    dayIndex: schedule.dayIndex,
    weekdayShort: schedule.shortName,
    dayNum,
    monthShort: MONTHS_SHORT[month - 1],
    fullPolishDate: isSameYear
      ? `${dayNum} ${MONTHS_GENITIVE[month - 1]}`
      : `${dayNum} ${MONTHS_GENITIVE[month - 1]} ${year}`,
    isClosed: schedule.closed,
    isToday: normalizedIso === warsaw.isoDate,
    openMinutes: schedule.openMinutes,
    closeMinutes: schedule.closeMinutes,
    hoursLabel: schedule.hoursLabel,
  };
}

/**
 * Returns `count` consecutive calendar days starting from today in Europe/Warsaw,
 * safe from browser local timezone shifts.
 */
export function getNextWarsawDays(
  count: number,
  slots?: OpeningHourSlot[] | null,
  now: Date = new Date()
): ReservationDayOption[] {
  const warsaw = getWarsawNow(now);
  const baseUtcNoon = Date.UTC(warsaw.year, warsaw.month - 1, warsaw.day, 12, 0, 0);
  const out: ReservationDayOption[] = [];

  for (let i = 0; i < count; i++) {
    const d = new Date(baseUtcNoon + i * 86_400_000);
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth() + 1;
    const dayNum = d.getUTCDate();
    const isoDate = `${year}-${String(month).padStart(2, "0")}-${String(
      dayNum
    ).padStart(2, "0")}`;
    const schedule = getScheduleForDate(isoDate, slots);
    const isSameYear = year === warsaw.year;

    out.push({
      isoDate,
      dayIndex: schedule.dayIndex,
      weekdayShort: schedule.shortName,
      dayNum,
      monthShort: MONTHS_SHORT[month - 1],
      fullPolishDate: isSameYear
        ? `${dayNum} ${MONTHS_GENITIVE[month - 1]}`
        : `${dayNum} ${MONTHS_GENITIVE[month - 1]} ${year}`,
      isClosed: schedule.closed,
      isToday: i === 0,
      openMinutes: schedule.openMinutes,
      closeMinutes: schedule.closeMinutes,
      hoursLabel: schedule.hoursLabel,
    });
  }

  return out;
}

/**
 * Returns 14 consecutive calendar days starting from today in Europe/Warsaw.
 */
export function getNext14WarsawDays(
  slots?: OpeningHourSlot[] | null,
  now: Date = new Date()
): ReservationDayOption[] {
  return getNextWarsawDays(14, slots, now);
}

/**
 * Computes 30-minute reservation time slots dynamically from the day's opening hours.
 * Last bookable slot is always `closeMinutes - 30` (e.g. closing 20:00 -> last slot 19:30).
 */
export function getReservationTimeSlotsForDay(
  day: Pick<ReservationDayOption, "isClosed" | "openMinutes" | "closeMinutes">
): string[] {
  if (day.isClosed || day.openMinutes == null || day.closeMinutes == null) {
    return [];
  }

  const firstSlot = Math.ceil(day.openMinutes / 30) * 30;
  const lastSlot = day.closeMinutes - 30;
  if (lastSlot < firstSlot) return [];

  const slots: string[] = [];
  for (let mins = firstSlot; mins <= lastSlot; mins += 30) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
  return slots;
}

/**
 * Converts all-caps Sanity menu ingredient strings into clean editorial sentence-case.
 */
export function formatIngredients(text?: string): string {
  if (!text) return "";
  const trimmed = text.trim();
  if (!trimmed) return "";

  const letters = trimmed.replace(/[^A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/g, "");
  const upperCount = (trimmed.match(/[A-ZĄĆĘŁŃÓŚŹŻ]/g) || []).length;
  const isMostlyUpper =
    letters.length > 4 && upperCount / letters.length > 0.7;

  if (!isMostlyUpper) {
    return trimmed;
  }

  const normalized = trimmed
    .replace(/\s*\/\s*/g, " · ")
    .replace(/\s*[—]\s*/g, " - ")
    .toLocaleLowerCase("pl-PL");

  return normalized.charAt(0).toLocaleUpperCase("pl-PL") + normalized.slice(1);
}
