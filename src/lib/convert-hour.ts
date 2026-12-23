/** The wall-clock time in a zone, stored as if it were UTC. */
function wallClock(date: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(date)
      .map(({ type, value }) => [type, Number(value)]),
  );
  return Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
  );
}

const DAY = 24 * 60 * 60 * 1000;
const startOfDay = (time: number) => Math.floor(time / DAY) * DAY;

/**
 * Converts today's `hour` o'clock in one zone to another zone. "Today" is
 * needed because daylight saving changes the answer during the year.
 */
export function convertHour(hour: number, from: string, to: string, now: Date) {
  const nowInFrom = wallClock(now, from);
  const target = startOfDay(nowInFrom) + hour * 60 * 60 * 1000;
  const minute = Math.floor(now.getTime() / 60_000) * 60_000;
  const instant = new Date(target - (nowInFrom - minute));

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: to,
    hour: "numeric",
    minute: "2-digit",
  })
    .format(instant)
    .replace(":00", "");
  const dayShift = (startOfDay(wallClock(instant, to)) - startOfDay(target)) / DAY;

  return { time, dayShift };
}
