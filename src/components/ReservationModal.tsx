"use client";

import React, { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import { useReservationModal } from "@/components/ReservationModalContext";
import { ReservationForm } from "@/components/ReservationForm";
import { analytics, type ReservationCloseMethod } from "@/lib/analytics";
import type { OpeningHourSlot } from "@/lib/opening-hours";

function ReservationModalDialog({
  closeModal,
  openingHours,
  venuePhone,
  venuePhoneClean,
}: {
  closeModal: () => void;
  openingHours: OpeningHourSlot[];
  venuePhone: string;
  venuePhoneClean: string;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleStepChange = useCallback(
    (nextStep: 1 | 2, completed: boolean) => {
      setStep(nextStep);
      setIsCompleted(completed);
    },
    []
  );

  const handleDismiss = useCallback(
    (method: ReservationCloseMethod) => {
      if (!isCompleted) {
        analytics.reservationAbandoned(step, method);
      }
      closeModal();
    },
    [closeModal, isCompleted, step]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleDismiss("escape");
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleDismiss]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1F191A]/45 backdrop-blur-[2px]"
        onClick={() => handleDismiss("backdrop")}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-[540px] max-h-[92vh] flex flex-col overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-ink)]">
        {/* 2-segment burgundy progress bar */}
        <div
          className="grid grid-cols-2 gap-1.5 px-6 pt-5 shrink-0"
          aria-hidden="true"
        >
          <div className="h-[3px] rounded-[1px] bg-[var(--brand-primary)]" />
          <div
            className={`h-[3px] rounded-[1px] transition-colors ${
              step === 2 || isCompleted
                ? "bg-[var(--brand-primary)]"
                : "bg-[var(--border-hairline)]"
            }`}
          />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 pt-4 pb-4 shrink-0">
          <div>
            <h2
              id="reservation-modal-title"
              className="font-heading text-2xl font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-ink)]"
            >
              Zarezerwuj stolik
            </h2>
            {!isCompleted && (
              <p className="mt-1 text-xs tabular-nums text-[var(--text-muted)]">
                Krok {step} z 2
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleDismiss("button_x")}
            aria-label="Zamknij"
            className="rounded-[4px] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-ink)] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-4">
          <ReservationForm
            openingHours={openingHours}
            venuePhone={venuePhone}
            venuePhoneClean={venuePhoneClean}
            onStepChange={handleStepChange}
            onClose={closeModal}
          />
        </div>
      </div>
    </div>
  );
}

export function ReservationModal() {
  const { isOpen, closeModal, openingHours, venuePhone, venuePhoneClean } =
    useReservationModal();

  if (!isOpen) return null;

  return (
    <ReservationModalDialog
      closeModal={closeModal}
      openingHours={openingHours}
      venuePhone={venuePhone}
      venuePhoneClean={venuePhoneClean}
    />
  );
}
