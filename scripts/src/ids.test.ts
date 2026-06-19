import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { formatId, parseId, isValidId, PREFIXES, type Prefix } from "./ids.js";

/**
 * Independent (model) validity check that does NOT reuse ID_REGEX, so the
 * property test is not tautological against the implementation.
 */
function refIsValidId(s: string): boolean {
  const hyphen = s.indexOf("-");
  if (hyphen === -1) {
    return false;
  }
  const prefix = s.slice(0, hyphen);
  const num = s.slice(hyphen + 1);
  if (!(PREFIXES as readonly string[]).includes(prefix)) {
    return false;
  }
  if (num.length !== 3) {
    return false;
  }
  for (const ch of num) {
    if (ch < "0" || ch > "9") {
      return false;
    }
  }
  // Ensure there is no second hyphen / trailing content.
  return `${prefix}-${num}` === s;
}

describe("ID format validity and round-trip", () => {
  // Feature: ai-agentic-boilerplate, Property 1: ID format validity and round-trip
  it("Property 1: valid IDs round-trip and validity matches the spec regex", () => {
    fc.assert(
      fc.property(
        fc.constantFrom<Prefix>(...PREFIXES),
        fc.integer({ min: 0, max: 999 }),
        (prefix, n) => {
          const id = formatId(prefix, n);
          // Formatting a defined prefix + 0..999 yields an accepted ID.
          expect(isValidId(id)).toBe(true);
          // Round-trip: parsing returns the original prefix and number.
          const parsed = parseId(id);
          expect(parsed).not.toBeNull();
          expect(parsed!.prefix).toBe(prefix);
          expect(parsed!.n).toBe(n);
        },
      ),
      { numRuns: 200 },
    );

    // Conversely: for arbitrary strings, the validator agrees with an
    // independent reference predicate (so non-matching strings are rejected).
    fc.assert(
      fc.property(fc.string(), (s) => {
        expect(isValidId(s)).toBe(refIsValidId(s));
      }),
      { numRuns: 300 },
    );
  });
});
