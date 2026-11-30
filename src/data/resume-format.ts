type Edition = "web" | "pdf";
type ResumeText = string | { web: string; pdf?: string } | { web?: never; pdf: string };

/** Select shared lines and the wording explicitly supplied for this edition.
 * @param lines Résumé paragraphs or accomplishments in reading order.
 * @param edition The output being rendered.
 * @returns The visible lines, in their original order.
 */
export function textFor(lines: readonly ResumeText[], edition: Edition): string[] {
  return lines.map(line => typeof line === "string" ? line : line[edition])
    .filter(line => line !== undefined);
}

interface YearMonth {
  year: number;
  month: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
}

const months = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

/** Format one calendar month without a time zone or locale dependency.
 * @param date The year and one-based month.
 * @param edition The PDF abbreviates longer month names.
 * @returns The month and year as displayed.
 */
function monthYear(date: YearMonth, edition: Edition): string {
  const name = months[date.month - 1];
  const month = edition === "pdf" && name.length > 3 ? name.slice(0, 3) + "." : name;
  return `${month} ${date.year}`;
}

/** Format a job's dates, including an open-ended current role.
 * @param tenure The first and optional final month of employment.
 * @param edition The output being rendered.
 * @returns The employment period.
 */
export function formatTenure(tenure: { start: YearMonth; end?: YearMonth }, edition: Edition): string {
  const present = edition === "web" ? "present" : "Present";
  return `${monthYear(tenure.start, edition)} – ${tenure.end ? monthYear(tenure.end, edition) : present}`;
}
