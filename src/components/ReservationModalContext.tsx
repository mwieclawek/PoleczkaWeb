"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { analytics } from "@/lib/analytics";
import {
  DEFAULT_OPENING_HOURS,
  type OpeningHourSlot,
} from "@/lib/opening-hours";

interface ReservationModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  openingHours: OpeningHourSlot[];
  setOpeningHours: (hours: OpeningHourSlot[]) => void;
}

const ReservationModalContext = createContext<ReservationModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
  openingHours: DEFAULT_OPENING_HOURS,
  setOpeningHours: () => {},
});

export function ReservationModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [openingHours, setOpeningHours] = useState<OpeningHourSlot[]>(
    DEFAULT_OPENING_HOURS
  );

  const openModal = () => {
    setIsOpen(true);
    analytics.reservationIntent();
  };

  return (
    <ReservationModalContext.Provider
      value={{
        isOpen,
        openModal,
        closeModal: () => setIsOpen(false),
        openingHours,
        setOpeningHours,
      }}
    >
      {children}
    </ReservationModalContext.Provider>
  );
}

export function OpeningHoursSync({
  openingHours,
}: {
  openingHours?: OpeningHourSlot[] | null;
}) {
  const { setOpeningHours } = useReservationModal();

  useEffect(() => {
    if (openingHours && openingHours.length > 0) {
      setOpeningHours(openingHours);
    }
  }, [openingHours, setOpeningHours]);

  return null;
}

export function useReservationModal() {
  return useContext(ReservationModalContext);
}
