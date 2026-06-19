import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { isIntegrityValid } from "./integrity.js";
import type { Model, Entry } from "./model.js";
import { formatId, PREFIXES, type Prefix } from "./ids.js";

/**
 * Independent reference: the model satisfies referential integrity AND
 * reverse-link consistency iff this returns true. Deliberately written
 * straight from the Property 2 definition.
 */
function refIntegrityValid(model: Model): boolean {
  const keys = new Set(Object.keys(model.ids));
  for (const [id, e] of Object.entries(model.ids)) {
    for (const d of e.downstream) {
      if (!keys.has(d)) return false;
      if (!model.ids[d].upstream.includes(id)) return false;
    }
    for (const u of e.upstream) {
      if (!keys.has(u)) return false;
      if (!model.ids[u].downstream.includes(id)) return false;
    }
  }
  return true;
}

const blankEntry = (): Entry => ({
  title: "t",
  type: "BR",
  stage: "s",
  owner: "o",
  source: "docs/x.md",
  upstream: [],
  downstream: [],
});

// Generator producing arbitrary link structures over a small ID pool, with
// controlled injection of dangling links (references to "fake" IDs) and
// asymmetric pairs (one-directional links).
const modelArb: fc.Arbitrary<Model> = fc
  .uniqueArray(
    fc.tuple(fc.constantFrom<Prefix>(...PREFIXES), fc.integer({ min: 0, max: 30 })),
    { selector: ([p, n]) => formatId(p, n), minLength: 1, maxLength: 8 },
  )
  .map((pairs) => pairs.map(([p, n]) => formatId(p, n)))
  .chain((ids) => {
    // A pool that may include non-existent IDs to create dangling links.
    const pool = [...ids, "ZZ-999-FAKE", "QA-998"];
    const linkArb = fc.subarray(pool);
    return fc.tuple(...ids.map(() => fc.record({ up: linkArb, down: linkArb }))).map((links) => {
      const map: Record<string, Entry> = {};
      ids.forEach((id, i) => {
        map[id] = { ...blankEntry(), upstream: links[i].up, downstream: links[i].down };
      });
      return { version: 1, ids: map };
    });
  });

describe("referential integrity and reverse-link consistency", () => {
  // Feature: ai-agentic-boilerplate, Property 2: Traceability referential integrity and reverse-link consistency
  it("Property 2: accepts iff all links resolve to keys and are bidirectionally consistent", () => {
    fc.assert(
      fc.property(modelArb, (model) => {
        expect(isIntegrityValid(model)).toBe(refIntegrityValid(model));
      }),
      { numRuns: 300 },
    );
  });
});
