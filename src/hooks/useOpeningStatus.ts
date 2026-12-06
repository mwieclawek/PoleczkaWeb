"use client";

import { useEffect, useState } from "react";
import {
  getOpeningStatus,
  type OpeningHourSlot,
  type OpeningStatus,
} from "@/lib/opening-hours";

/**
 * Hydration-safe hook computing live Europe/Warsaw opening status only after mount.
 */
export function useOpeningStatus(
  openingHours?: OpeningHourSlot[] | null
): OpeningStatus | null {
  const [status, setStatus] = useState<OpeningStatus | null>(null);

  useEffect(() => {
    const update = () => {
      setStatus(getOpeningStatus(openingHours));
    };

    update();
    const intervalId = window.setInterval(update, 60_000);
    return () => window.clearInterval(intervalId);
  }, [openingHours]);

  return status;
}
