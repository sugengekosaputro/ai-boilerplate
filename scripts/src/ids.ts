/**
 * Traceable ID scheme: `PREFIX-NNN`.
 *
 * An uppercase prefix drawn from the 12 defined prefixes, a hyphen, then a
 * zero-padded three-digit decimal number (000-999).
 *
 * Formally a valid ID matches:
 *   ^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$
 *
 * See docs/traceability/id-scheme.md and design.md "Traceable ID Scheme".
 */

export const PREFIXES = [
  "BR",
  "PRD",
  "US",
  "AC",
  "NFR",
  "ADR",
  "API",
  "DB",
  "BE",
  "FE",
  "QA",
  "OBS",
] as const;

export type Prefix = (typeof PREFIXES)[number];

/** Set form for fast membership tests. */
export const PREFIX_SET: ReadonlySet<string> = new Set(PREFIXES);

/** The canonical ID regular expression. */
export const ID_REGEX = /^(BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}$/;

export interface ParsedId {
  prefix: Prefix;
  n: number;
}

/**
 * Format a prefix and number into a Traceable ID.
 *
 * The number is zero-padded to three digits. Callers are expected to pass
 * `n` in the range 0..999; values outside that range will not produce a
 * valid ID (and `isValidId` will reject the result).
 */
export function formatId(prefix: string, n: number): string {
  return `${prefix}-${String(n).padStart(3, "0")}`;
}

/** Return true iff `s` is a syntactically valid Traceable ID. */
export function isValidId(s: string): boolean {
  return ID_REGEX.test(s);
}

/**
 * Parse a Traceable ID into its prefix and numeric components.
 * Returns null when `s` is not a valid ID.
 */
export function parseId(s: string): ParsedId | null {
  if (!isValidId(s)) {
    return null;
  }
  const hyphen = s.indexOf("-");
  const prefix = s.slice(0, hyphen) as Prefix;
  const n = Number.parseInt(s.slice(hyphen + 1), 10);
  return { prefix, n };
}

/** Extract the prefix of an ID, or null if the ID is invalid. */
export function prefixOf(s: string): Prefix | null {
  const parsed = parseId(s);
  return parsed ? parsed.prefix : null;
}
