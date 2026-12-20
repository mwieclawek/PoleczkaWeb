/**
 * Analytics utilities for Microsoft Clarity (Smart Events, Custom Tags, Session Upgrade)
 * and Google Analytics 4 (GA4).
 *
 * IMPORTANT (RODO/GDPR): Never send PII (name, phone, email, free-text notes)
 * to Clarity or GA4 — only structural funnel stages, sources, and error categories.
 */

export type ReservationSource =
  | "hero"
  | "navbar_desktop"
  | "navbar_mobile"
  | "navbar_drawer"
  | "cta_section"
  | "other";

export type ReservationCloseMethod = "button_x" | "backdrop" | "escape";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

/**
 * Send a custom event to GA4.
 * Safe to call server-side - checks for window/gtag availability.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  try {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }
    window.gtag("event", eventName, params ?? {});
  } catch (err) {
    console.warn("Analytics trackEvent error:", err);
  }
}

/**
 * Send a Smart Event to Microsoft Clarity (`clarity("event", name)`).
 * Appears in Clarity Filters -> Smart events and can be used to build Funnels.
 */
export function trackClarityEvent(eventName: string): void {
  try {
    if (typeof window === "undefined" || typeof window.clarity !== "function") {
      return;
    }
    window.clarity("event", eventName);
  } catch (err) {
    console.warn("Clarity event error:", err);
  }
}

/**
 * Set a Custom Tag in Microsoft Clarity (`clarity("set", key, value)`).
 * Appears in Clarity Filters -> Custom tags and on session recording cards.
 */
export function setClarityTag(key: string, value: string | string[]): void {
  try {
    if (typeof window === "undefined" || typeof window.clarity !== "function") {
      return;
    }
    window.clarity("set", key, value);
  } catch (err) {
    console.warn("Clarity set tag error:", err);
  }
}

/**
 * Ask Microsoft Clarity to prioritize recording & retaining this session.
 */
export function upgradeClaritySession(reason: string): void {
  try {
    if (typeof window === "undefined" || typeof window.clarity !== "function") {
      return;
    }
    window.clarity("upgrade", reason);
  } catch (err) {
    console.warn("Clarity upgrade error:", err);
  }
}

/**
 * Pre-defined event helpers for common actions & the reservation funnel.
 */
export const analytics = {
  reservationIntent: (source: ReservationSource = "other") => {
    trackEvent("reservation_intent", { source });
    trackClarityEvent("reservation_open");
    setClarityTag("reservation_source", source);
    setClarityTag("reservation_stage", "opened");
    upgradeClaritySession("reservation_started");
  },

  reservationGuestsSelected: (guests: string) => {
    trackEvent("reservation_guests_selected", { guests });
    trackClarityEvent("reservation_guests_selected");
    setClarityTag("reservation_guests", guests);
  },

  reservationCalendarOpened: () => {
    trackEvent("reservation_calendar_opened");
    trackClarityEvent("reservation_calendar_opened");
  },

  reservationDaySelected: (picker: "quick" | "calendar") => {
    trackEvent("reservation_day_selected", { picker });
    trackClarityEvent("reservation_day_selected");
    setClarityTag("reservation_stage", "day_selected");
  },

  reservationNoSlotsToday: () => {
    trackEvent("reservation_no_slots_today");
    trackClarityEvent("reservation_no_slots_today");
    setClarityTag("reservation_issue", "today_slots_passed");
  },

  reservationTimeSelected: () => {
    trackEvent("reservation_time_selected");
    trackClarityEvent("reservation_time_selected");
    setClarityTag("reservation_stage", "time_selected");
  },

  reservationStep1Error: (issue: "missing_day" | "missing_time") => {
    trackEvent("reservation_step1_error", { issue });
    trackClarityEvent("reservation_step1_error");
    setClarityTag("reservation_issue", issue);
  },

  reservationStep2Reached: (guests: string) => {
    trackEvent("reservation_step2_reached", { guests });
    trackClarityEvent("reservation_step2_reached");
    setClarityTag("reservation_guests", guests);
    setClarityTag("reservation_stage", "step2_reached");
  },

  reservationStep2Back: () => {
    trackEvent("reservation_step2_back");
    trackClarityEvent("reservation_step2_back");
  },

  reservationValidationError: (fields: string[]) => {
    const cleanFields = fields.filter(Boolean);
    trackEvent("reservation_validation_error", {
      fields: cleanFields.join(","),
    });
    trackClarityEvent("reservation_validation_error");
    if (cleanFields.length > 0) {
      setClarityTag(
        "reservation_issue",
        cleanFields.map((f) => `validation_${f}`)
      );
    }
  },

  reservationSubmitAttempt: (guests: string) => {
    trackEvent("reservation_submit_attempt", { guests });
    trackClarityEvent("reservation_submit_attempt");
    setClarityTag("reservation_stage", "submitting");
  },

  reservationSuccess: (params?: Record<string, string | number | boolean>) => {
    trackEvent("reservation_success", params);
    trackClarityEvent("reservation_success");
    setClarityTag("reservation_stage", "success");
  },

  reservationSubmitError: () => {
    trackEvent("reservation_submit_error");
    trackClarityEvent("reservation_submit_error");
    setClarityTag("reservation_stage", "submit_error");
    setClarityTag("reservation_issue", "api_error");
  },

  reservationAbandoned: (step: 1 | 2, method: ReservationCloseMethod) => {
    const eventName =
      step === 1 ? "reservation_abandoned_step1" : "reservation_abandoned_step2";
    trackEvent(eventName, { close_method: method });
    trackClarityEvent(eventName);
    setClarityTag("reservation_stage", step === 1 ? "abandoned_step1" : "abandoned_step2");
    setClarityTag("reservation_close_method", method);
  },

  viewedMenuSection: () => trackEvent("viewed_menu_section"),

  // Backward-compatible aliases
  reservationSubmitted: (guests: string) => {
    trackEvent("reservation_success", { guests });
    trackClarityEvent("reservation_success");
    setClarityTag("reservation_stage", "success");
  },

  reservationModalOpened: (source: ReservationSource = "other") => {
    analytics.reservationIntent(source);
  },

  menuViewed: () => trackEvent("viewed_menu_section"),

  ctaClicked: (label: string) =>
    trackEvent("cta_clicked", { button_label: label }),
};
