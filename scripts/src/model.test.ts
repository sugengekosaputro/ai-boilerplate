import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { loadModel, serializeModel, type Model, type Entry } from "./model.js";
import { formatId, PREFIXES, type Prefix } from "./ids.js";

// A "safe" printable-ASCII string generator for metadata fields. js-yaml
// round-trips these reliably without provoking exotic block-scalar edge cases.
const safeText = fc.string({
  unit: fc.constantFrom(
    ...Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)),
  ),
  maxLength: 40,
});

// Generate a set of unique Traceable IDs.
const uniqueIds = fc
  .uniqueArray(
    fc.tuple(fc.constantFrom<Prefix>(...PREFIXES), fc.integer({ min: 0, max: 999 })),
    { selector: ([p, n]) => formatId(p, n), maxLength: 12 },
  )
  .map((pairs) => pairs.map(([p, n]) => formatId(p, n)));

const modelArb: fc.Arbitrary<Model> = uniqueIds.chain((ids) => {
  const idSet = fc.constantFrom(...(ids.length > 0 ? ids : ["BR-000"]));
  const entryArb = (): fc.Arbitrary<Entry> =>
    fc.record({
      title: safeText,
      type: safeText,
      stage: safeText,
      owner: safeText,
      source: safeText,
      upstream: ids.length > 0 ? fc.subarray(ids) : fc.constant<string[]>([]),
      downstream: ids.length > 0 ? fc.subarray(ids) : fc.constant<string[]>([]),
    });
  void idSet;

  const entriesArb = fc.tuple(...ids.map(() => entryArb()));
  return entriesArb.map((entries) => {
    const map: Record<string, Entry> = {};
    ids.forEach((id, i) => {
      map[id] = entries[i];
    });
    return { version: 1, ids: map };
  });
});

describe("requirements.yml serialization round-trip", () => {
  // Feature: ai-agentic-boilerplate, Property 9: requirements.yml serialization round-trip
  it("Property 9: emitting a model to YAML and parsing it back yields an equivalent model", () => {
    fc.assert(
      fc.property(modelArb, (model) => {
        const text = serializeModel(model);
        const loaded = loadModel(text);
        expect(loaded.ok).toBe(true);
        expect(loaded.model).toEqual(model);
      }),
      { numRuns: 200 },
    );
  });
});
