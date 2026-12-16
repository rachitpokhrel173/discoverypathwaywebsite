/** Today's date in Nepal (Asia/Kathmandu) as YYYY-MM-DD. */
export function nepalToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(now);
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Saturday is the office's day off. */
export function isOfficeDay(iso: string): boolean {
  return new Date(`${iso}T00:00:00Z`).getUTCDay() !== 6;
}

/** The next `count` open office days, starting tomorrow (Nepal time). */
export function upcomingOfficeDays(count = 14, now = new Date()): string[] {
  const days: string[] = [];
  let d = nepalToday(now);
  while (days.length < count) {
    d = addDays(d, 1);
    if (isOfficeDay(d)) days.push(d);
  }
  return days;
}

/** A date is bookable if it is an office day from tomorrow up to 60 days ahead. */
export function isBookableDate(iso: string, now = new Date()): boolean {
  const today = nepalToday(now);
  return iso > today && iso <= addDays(today, 60) && isOfficeDay(iso);
}

export function formatDateLong(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatTime12(hhmm: string): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Google Calendar "add event" link for a slot (Nepal time, UTC+5:45). */
export function googleCalendarLink({
  title,
  date,
  time,
  minutes,
  details,
  location,
}: {
  title: string;
  date: string;
  time: string;
  minutes: number;
  details: string;
  location: string;
}): string {
  const start = new Date(`${date}T${time}:00+05:45`);
  const end = new Date(start.getTime() + minutes * 60_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
