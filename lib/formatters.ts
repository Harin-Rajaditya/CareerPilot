/**
 * Formatters and pluralization helpers for CareerPilot.
 */

/**
 * Standardize score formatting to exactly one decimal place.
 * Examples: 42.75 -> "42.8", 6.81 -> "6.8", 22.8 -> "22.8", 40 -> "40.0"
 */
export function formatScoreOneDecimal(score: number): string {
  if (typeof score !== "number" || Number.isNaN(score)) {
    return "0.0";
  }
  return score.toFixed(1);
}

/**
 * Return singular or plural noun depending on count.
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural || `${singular}s`);
}

/**
 * Return formatted count with singular or plural noun.
 * Example: 1, "learning resource" -> "1 learning resource"
 *          3, "learning resource" -> "3 learning resources"
 */
export function pluralizeWithCount(count: number, singular: string, plural?: string): string {
  return `${count} ${pluralize(count, singular, plural)}`;
}
