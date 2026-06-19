import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { findReachabilityGaps, referenceReachabilityGaps } from "./reachability.js";
import type { Model, Entry } from "./model.js";
import { formatId, PREFIXES, type Prefix } from "./ids.js";

const blankEntry = (): Entry => ({
  title: "t",
  type: "BR",
  stage: "s",
  owner: "o",
  source: "docs/x.md",
  upstream: [],
  downstream: [],
});

// Generate random ID graphs. Downstream edges point only at existing IDs but
// may form cycles (an edge can target any node, including ancestors/self), so
// the cycle-safety of the production BFS is exercised.
const graphArb: fc.Arbitrary<Model> = fc
  .uniqueArray(
    fc.tuple(fc.constantFrom<Prefix>(...PREFIXES), fc.integer({ min: 0, max: 40 })),
    { selector: ([p, n]) => formatId(p, n), minLength: 1, maxLength: 12 },
  )
  .map((pairs) => pairs.map(([p, n]) => formatId(p, n)))
  .chain((ids) => {
    const edgeArb = fc.subarray(ids);
    return fc.tuple(...ids.map(() => edgeArb)).map((downs) => {
      const map: Record<string, Entry> = {};
      ids.forEach((id, i) => {
        map[id] = { ...blankEntry(), downstream: downs[i] };
      });
      return { version: 1, ids: map };
    });
  });

describe("business-requirement-to-test reachability", () => {
  // Feature: ai-agentic-boilerplate, Property 3: Business-requirement-to-test reachability
  it("Property 3: reported gaps equal the BR set with no downstream-reachable QA (model-based)", () => {
    fc.assert(
      fc.property(graphArb, (model) => {
        const actual = findReachabilityGaps(model);
        const expected = referenceReachabilityGaps(model);
        expect(actual).toEqual(expected);
      }),
      { numRuns: 300 },
    );
  });
});

// Reachability edge cases (task 8.11).
function model(ids: Record<string, string[]>): Model {
  const map: Record<string, Entry> = {};
  for (const [id, downstream] of Object.entries(ids)) {
    map[id] = { ...blankEntry(), downstream };
  }
  return { version: 1, ids: map };
}

describe("reachability edge cases", () => {
  it("BR directly linked to QA has no gap", () => {
    const m = model({ "BR-001": ["QA-001"], "QA-001": [] });
    expect(findReachabilityGaps(m)).toEqual([]);
  });

  it("long linear chain BR -> ... -> QA has no gap", () => {
    const m = model({
      "BR-001": ["PRD-001"],
      "PRD-001": ["US-001"],
      "US-001": ["BE-001"],
      "BE-001": ["QA-001"],
      "QA-001": [],
    });
    expect(findReachabilityGaps(m)).toEqual([]);
  });

  it("disconnected BR is reported as a gap", () => {
    const m = model({ "BR-001": [], "QA-001": [] });
    expect(findReachabilityGaps(m)).toEqual(["BR-001"]);
  });

  it("a BR that only reaches non-QA nodes is a gap", () => {
    const m = model({ "BR-001": ["PRD-001"], "PRD-001": ["US-001"], "US-001": [] });
    expect(findReachabilityGaps(m)).toEqual(["BR-001"]);
  });

  it("a graph containing a cycle terminates and reports correctly", () => {
    // Cycle PRD-001 <-> US-001 with no QA: BR-001 is a gap, must not loop forever.
    const m = model({
      "BR-001": ["PRD-001"],
      "PRD-001": ["US-001"],
      "US-001": ["PRD-001"],
    });
    expect(findReachabilityGaps(m)).toEqual(["BR-001"]);
  });

  it("a cycle that eventually reaches QA reports no gap", () => {
    const m = model({
      "BR-001": ["PRD-001"],
      "PRD-001": ["US-001"],
      "US-001": ["PRD-001", "QA-001"],
      "QA-001": [],
    });
    expect(findReachabilityGaps(m)).toEqual([]);
  });
});
