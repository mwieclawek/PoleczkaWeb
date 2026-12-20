"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { analytics, type ReservationSource } from "@/lib/analytics";
import {
  DEFAULT_OPENING_HOURS,
  type OpeningHourSlot,
} from "@/lib/opening-hours";

export const DEFAULT_VENUE_PHONE = "+48 71 880 87 08";
export const DEFAULT_VENUE_PHONE_CLEAN = "+48718808708";

interface ContactSyncInfo {
  openingHours?: OpeningHourSlot[] | null;
  phone?: string | null;
  phoneClean?: string | null;
}

interface ReservationModalContextType {
  isOpen: boolean;
  openModal: (source?: ReservationSource) => void;
  closeModal: () => void;
  openingHours: OpeningHourSlot[];
  setOpeningHours: (hours: OpeningHourSlot[]) => void;
  venuePhone: string;
  venuePhoneClean: string;
  setContactInfo: (info: ContactSyncInfo) => void;
}

const ReservationModalContext = createContext<ReservationModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
  openingHours: DEFAULT_OPENING_HOURS,
  setOpeningHours: () => {},
  venuePhone: DEFAULT_VENUE_PHONE,
  venuePhoneClean: DEFAULT_VENUE_PHONE_CLEAN,
  setContactInfo: () => {},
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
  const [venuePhone, setVenuePhone] = useState<string>(DEFAULT_VENUE_PHONE);
  const [venuePhoneClean, setVenuePhoneClean] = useState<string>(
    DEFAULT_VENUE_PHONE_CLEAN
  );

  const openModal = useCallback((source: ReservationSource = "other") => {
    setIsOpen(true);
    analytics.reservationIntent(source);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const setContactInfo = useCallback((info: ContactSyncInfo) => {
    if (info.openingHours && info.openingHours.length > 0) {
      setOpeningHours(info.openingHours);
    }
    if (info.phone && info.phone.trim()) {
      setVenuePhone(info.phone.trim());
    }
    if (info.phoneClean && info.phoneClean.trim()) {
      setVenuePhoneClean(info.phoneClean.trim());
    }
  }, []);

  return (
    <ReservationModalContext.Provider
      value={{
        isOpen,
        openModal,
        closeModal,
        openingHours,
        setOpeningHours,
        venuePhone,
        venuePhoneClean,
        setContactInfo,
      }}
    >
      {children}
    </ReservationModalContext.Provider>
  );
}

export function OpeningHoursSync({
  openingHours,
  phone,
  phoneClean,
}: {
  openingHours?: OpeningHourSlot[] | null;
  phone?: string | null;
  phoneClean?: string | null;
}) {
  const { setContactInfo } = useReservationModal();

  useEffect(() => {
    setContactInfo({ openingHours, phone, phoneClean });
  }, [openingHours, phone, phoneClean, setContactInfo]);

  return null;
}

export function useReservationModal() {
  return useContext(ReservationModalContext);
}
