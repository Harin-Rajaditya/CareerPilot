/**
 * CareerPilot Placement Timeline Generator
 *
 * POLICY & SCHEDULE RULE:
 * For a student graduating in academic year G, candidate placement windows are:
 * 1. Summer Internship Season: June (G - 1)
 * 2. Early Campus Drives: October (G - 1)
 * 3. Regular Placement Season: December (G - 1)
 * 4. Spring Placement Drives: April G
 * 5. Degree Completion / Immediate Join: July G
 *
 * Windows remain selectable through the final calendar day of their target month.
 * Any window whose end date is strictly prior to the reference date is excluded.
 */

export interface PlacementWindowConfig {
  season: string;
  monthName: string;
  monthIndex: number; // 0-based: 3 = April, 5 = June, 6 = July, 9 = October, 11 = December
  yearOffset: number; // -1 for penultimate year, 0 for graduation year
}

export const CANDIDATE_PLACEMENT_WINDOWS: readonly PlacementWindowConfig[] = [
  { season: "Summer Internship Season", monthName: "June", monthIndex: 5, yearOffset: -1 },
  { season: "Early Campus Drives", monthName: "October", monthIndex: 9, yearOffset: -1 },
  { season: "Regular Placement Season", monthName: "December", monthIndex: 11, yearOffset: -1 },
  { season: "Spring Placement Drives", monthName: "April", monthIndex: 3, yearOffset: 0 },
  { season: "Degree Completion / Immediate Join", monthName: "July", monthIndex: 6, yearOffset: 0 },
];

/**
 * Returns the exact end of month Date (23:59:59.999) in local time.
 * Correctly accounts for month length and leap years.
 */
export function getEndOfMonth(year: number, monthIndex: number): Date {
  // Day 0 of (monthIndex + 1) is the last calendar day of monthIndex
  return new Date(year, monthIndex + 1, 0, 23, 59, 59, 999);
}

/**
 * Pure deterministic generator for dynamic placement timeline options.
 *
 * @param graduationYear The student's expected graduation year (e.g. 2027, 2031).
 * @param referenceDate Optional calendar date to evaluate future availability (defaults to now).
 * @returns Array of valid future placement window strings formatted as "Month Year".
 */
export function generatePlacementTimelines(
  graduationYear: number,
  referenceDate: Date = new Date()
): string[] {
  if (isNaN(graduationYear) || graduationYear < 1900 || graduationYear > 2100) {
    return [];
  }

  const validWindows: string[] = [];

  for (const config of CANDIDATE_PLACEMENT_WINDOWS) {
    const targetYear = graduationYear + config.yearOffset;
    const endOfTargetMonth = getEndOfMonth(targetYear, config.monthIndex);

    // Window is eligible if its final calendar day is greater than or equal to the reference date
    if (endOfTargetMonth.getTime() >= referenceDate.getTime()) {
      validWindows.push(`${config.monthName} ${targetYear}`);
    }
  }

  return validWindows;
}

/**
 * Validates whether a given placement timeline string is a valid future candidate for the graduation year.
 */
export function isValidPlacementTimeline(
  timeline: string,
  graduationYear: number,
  referenceDate: Date = new Date()
): boolean {
  if (!timeline || typeof timeline !== "string") return false;
  const valid = generatePlacementTimelines(graduationYear, referenceDate);
  return valid.includes(timeline.trim());
}
