// Splits a display value like "1,900+" into its number and surrounding text so
// only the digits animate while the prefix/suffix stay fixed.
export function parseStat(value) {
  // Whole-string match with exactly one digit run (must start with a digit), so
  // values like "v2.0", "24/7" or ",," are left as plain text instead of animating.
  const match = value.match(/^(\D*)(\d[\d,]*)(\D*)$/);
  if (!match) return null;
  return { prefix: match[1], target: Number(match[2].replace(/,/g, "")), suffix: match[3], grouped: match[2].includes(",") };
}
