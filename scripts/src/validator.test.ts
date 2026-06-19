import { describe, it, expect } from "vitest";
import fc from "fast-check";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildOutcome,
  validate,
  NO_GAPS_LINE,
  GAPS_LINE,
  renderOutcome,
  type Gap,
  type GapKind,
} from "./validator.js";

const GAP_KINDS: GapKind[] = [
  "yaml-parse",
  "malformed-id",
  "type-mismatch",
  "dangling-link",
  "asymmetric-link",
  "reachability",
  "matrix-consistency",
  "broken-reference",
  "missing-prefix",
];

const gapArb: fc.Arbitrary<Gap> = fc.record({
  kind: fc.constantFrom(...GAP_KINDS),
  detail: fc.string(),
});

describe("validator definitive-outcome contract", () => {
  // Feature: ai-agentic-boilerplate, Property 6: Validator definitive-outcome contract
  it("Property 6: exactly one outcome, mutually exclusive and exhaustive, matching gap existence", () => {
    fc.assert(
      fc.property(fc.array(gapArb, { maxLength: 20 }), (gaps) => {
        const outcome = buildOutcome(gaps);
        const hasGaps = gaps.length > 0;

        // Outcome line is exactly one of the two distinct sentinels.
        expect(NO_GAPS_LINE).not.toBe(GAPS_LINE);
        const isNoGaps = outcome.outcomeLine === NO_GAPS_LINE;
        const isGaps = outcome.outcomeLine === GAPS_LINE;
        expect(isNoGaps !== isGaps).toBe(true); // mutually exclusive + exhaustive

        if (hasGaps) {
          expect(outcome.exitCode).not.toBe(0);
          expect(outcome.outcomeLine).toBe(GAPS_LINE);
          expect(outcome.gaps.length).toBe(gaps.length);
          expect(outcome.gaps.length).toBeGreaterThan(0);
        } else {
          expect(outcome.exitCode).toBe(0);
          expect(outcome.outcomeLine).toBe(NO_GAPS_LINE);
          expect(outcome.gaps.length).toBe(0);
        }
      }),
      { numRuns: 300 },
    );
  });
});

// Outcome contract fixtures (task 8.23).
const here = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(here, "..", "..");

describe("outcome contract fixtures", () => {
  it("zero-gap fixture: the shipped Case Study yields exit 0 and 'no gaps detected'", () => {
    const yamlText = fs.readFileSync(
      path.join(packageRoot, "docs", "traceability", "requirements.yml"),
      "utf8",
    );
    const matrixText = fs.readFileSync(
      path.join(packageRoot, "docs", "traceability", "traceability-matrix.md"),
      "utf8",
    );
    const outcome = validate({
      yamlText,
      matrixText,
      packageRoot,
      exists: (p) => fs.existsSync(p),
    });
    expect(outcome.exitCode).toBe(0);
    expect(outcome.outcomeLine).toBe("no gaps detected");
    expect(outcome.gaps).toEqual([]);
  });

  it("multi-gap fixture: a broken model yields non-zero, 'gaps detected', and a complete list", () => {
    // Crafted to trigger several distinct gap kinds at once.
    const brokenYaml = `
version: 1
ids:
  BR-001:
    title: "Disconnected business requirement"
    type: BR
    stage: discovery
    owner: business-analyst
    source: docs/does-not-exist.md
    upstream: []
    downstream: [PRD-999]
  PRD-001:
    title: "Type does not match prefix"
    type: WRONG
    stage: product-definition
    owner: product-manager
    source: /absolute/path.md
    upstream: []
    downstream: []
`;
    const outcome = validate({
      yamlText: brokenYaml,
      packageRoot,
      exists: () => false,
    });

    expect(outcome.exitCode).not.toBe(0);
    expect(outcome.outcomeLine).toBe("gaps detected");
    expect(outcome.gaps.length).toBeGreaterThan(1);

    const kinds = new Set(outcome.gaps.map((g) => g.kind));
    // Dangling downstream link (PRD-999 not a key).
    expect(kinds.has("dangling-link")).toBe(true);
    // type "WRONG" != prefix "PRD".
    expect(kinds.has("type-mismatch")).toBe(true);
    // BR-001 reaches no QA.
    expect(kinds.has("reachability")).toBe(true);
    // Not all 12 prefixes present.
    expect(kinds.has("missing-prefix")).toBe(true);
    // Broken source references (missing + absolute).
    expect(kinds.has("broken-reference")).toBe(true);

    // The rendered report enumerates every gap.
    const rendered = renderOutcome(outcome);
    expect(rendered).toContain("gaps detected");
    for (const gap of outcome.gaps) {
      expect(rendered).toContain(gap.detail);
    }
  });

  it("invalid YAML short-circuits with a single yaml-parse gap", () => {
    const outcome = validate({ yamlText: "version: 1\nids: [unterminated" });
    expect(outcome.exitCode).not.toBe(0);
    expect(outcome.outcomeLine).toBe("gaps detected");
    expect(outcome.gaps).toHaveLength(1);
    expect(outcome.gaps[0].kind).toBe("yaml-parse");
  });
});
