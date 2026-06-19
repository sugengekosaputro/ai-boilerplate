import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { missingPrefixes } from "./coverage.js";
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

// Generate a model covering a random (possibly partial, possibly full) subset
// of the 12 prefixes.
const modelArb: fc.Arbitrary<Model> = fc
  .subarray([...PREFIXES] as Prefix[], { minLength: 0, maxLength: 12 })
  .chain((chosen) =>
    fc.tuple(...chosen.map(() => fc.integer({ min: 0, max: 999 }))).map((nums) => {
      const map: Record<string, Entry> = {};
      chosen.forEach((p, i) => {
        map[formatId(p, nums[i])] = blankEntry();
      });
      return { version: 1, ids: map };
    }),
  );

describe("Case Study covers all 12 prefixes", () => {
  // Feature: ai-agentic-boilerplate, Property 8: Case Study covers all 12 prefixes
  it("Property 8: missing set is empty iff the present prefixes are a superset of all 12", () => {
    fc.assert(
      fc.property(modelArb, (model) => {
        const present = new Set(
          Object.keys(model.ids).map((id) => id.slice(0, id.indexOf("-"))),
        );
        const expectedMissing = PREFIXES.filter((p) => !present.has(p));
        const actualMissing = missingPrefixes(model);
        expect(new Set(actualMissing)).toEqual(new Set(expectedMissing));

        const covers = actualMissing.length === 0;
        const isSuperset = PREFIXES.every((p) => present.has(p));
        expect(covers).toBe(isSuperset);
      }),
      { numRuns: 200 },
    );
  });
});
