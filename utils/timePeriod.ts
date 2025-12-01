/**
 * Converts months to years using rounding rules:
 * - If remainder <= 6, floor (truncate to lower year)
 * - If remainder > 6, ceil (round up to next year)
 *
 * Examples:
 * - 38 months → 38 % 12 = 2 (≤ 6) → 3 years
 * - 55 months → 55 % 12 = 7 (> 6) → 5 years
 */
export const monthsToRoundedYears = (months: number): number => {
  const remainder = months % 12;
  const years = Math.floor(months / 12);
  return remainder > 6 ? years + 1 : years;
};

/**
 * Converts rounded years back to months
 */
export const roundedYearsToMonths = (years: number): number => years * 12;
