"use client";

import { useSyncExternalStore } from "react";
import { convertHour } from "@/lib/convert-hour";

type VisitorTimeProps = {
  /** 24-hour time in `timeZone`. */
  hour: number;
  timeZone: string;
};

const neverChanges = () => () => {};

/**
 * Adds the visitor's own time under the Pakistan time. The server and the
 * first client render both return nothing, so hydration always matches.
 */
export function VisitorTime({ hour, timeZone }: VisitorTimeProps) {
  const text = useSyncExternalStore(
    neverChanges,
    () => describe(hour, timeZone),
    () => null,
  );

  return text && <p className="text-(--tone-muted)">{text}</p>;
}

function describe(hour: number, timeZone: string) {
  const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  // Some browsers cannot name their time zone. The Pakistan time is enough then.
  if (!visitorZone) return null;

  const now = new Date();
  const { time, dayShift } = convertHour(hour, timeZone, visitorZone, now);
  // Nothing to add when the visitor's clock already matches.
  if (dayShift === 0 && time === convertHour(hour, timeZone, timeZone, now).time) {
    return null;
  }

  const day =
    dayShift > 0 ? " the next day" : dayShift < 0 ? " the day before" : "";
  return `That is ${time}${day} in your time zone`;
}
