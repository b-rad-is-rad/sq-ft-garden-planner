import { Vegetable } from "./vegetables";

export interface ScheduleWindow {
  label: string;
  /** Human-readable relative timing, always shown. */
  relative: string;
  /** Concrete date range, only present when frost dates are known. */
  dateRange?: string;
}

export interface VegetableSchedule {
  startIndoors?: ScheduleWindow;
  plantOut: ScheduleWindow;
  harvest: ScheduleWindow;
  fallPlanting?: ScheduleWindow;
}

// Frost dates come from a date-only <input type="date">, which JS parses as
// UTC midnight. All math and formatting here stays in UTC so the date shown
// always matches what the user typed, regardless of local timezone.
function addWeeks(date: Date, weeks: number): Date {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + Math.round(weeks * 7));
  return d;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

function formatDate(d: Date): string {
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
}

/** Formats a frost date (a date-only value stored as UTC midnight) for display. */
export function formatFrostDate(d: Date): string {
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatRange(a: Date, b: Date): string {
  return `${formatDate(a)} – ${formatDate(b)}`;
}

function weeksLabel(weeks: number, anchor: string): string {
  const abs = Math.abs(Math.round(weeks * 10) / 10);
  const unit = abs === 1 ? "week" : "weeks";
  if (weeks === 0) return `at your ${anchor}`;
  return weeks < 0 ? `${abs} ${unit} before ${anchor}` : `${abs} ${unit} after ${anchor}`;
}

export function getVegetableSchedule(
  veg: Vegetable,
  lastFrostDate: Date | null,
  firstFrostDate: Date | null
): VegetableSchedule {
  const schedule: VegetableSchedule = {
    plantOut: {
      label: veg.sow === "direct" ? "Direct sow" : "Transplant outside",
      relative: weeksLabel(veg.plantOutWeeksRelativeToLastFrost, "last frost"),
      dateRange:
        lastFrostDate !== null
          ? formatDate(addWeeks(lastFrostDate, veg.plantOutWeeksRelativeToLastFrost))
          : undefined,
    },
    harvest: {
      label: "Harvest",
      relative: `${veg.daysToMaturityMin}–${veg.daysToMaturityMax} days after planting`,
    },
  };

  if (veg.sow !== "direct" && veg.startIndoorsWeeksBeforeLastFrost) {
    const weeksBefore = -veg.startIndoorsWeeksBeforeLastFrost;
    schedule.startIndoors = {
      label: "Start seeds indoors",
      relative: weeksLabel(weeksBefore, "last frost"),
      dateRange: lastFrostDate !== null ? formatDate(addWeeks(lastFrostDate, weeksBefore)) : undefined,
    };
  }

  if (lastFrostDate !== null) {
    const plantOutDate = addWeeks(lastFrostDate, veg.plantOutWeeksRelativeToLastFrost);
    schedule.harvest.dateRange = formatRange(
      addDays(plantOutDate, veg.daysToMaturityMin),
      addDays(plantOutDate, veg.daysToMaturityMax)
    );
  }

  if (veg.fallPlanting) {
    schedule.fallPlanting = {
      label: "Fall planting",
      relative: `${veg.fallPlanting.weeksBeforeFirstFrost} weeks before first frost`,
      dateRange:
        firstFrostDate !== null
          ? formatDate(addWeeks(firstFrostDate, -veg.fallPlanting.weeksBeforeFirstFrost))
          : undefined,
    };
  }

  return schedule;
}
