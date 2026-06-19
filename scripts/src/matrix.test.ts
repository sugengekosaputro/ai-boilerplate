import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { checkMatrixConsistency, extractMatrixIds } from "./matrix.js";
import { formatId, PREFIXES, type Prefix } from "./ids.js";

const idArb = fc
  .tuple(fc.constantFrom<Prefix>(...PREFIXES), fc.integer({ min: 0, max: 999 }))
  .map(([p, n]) => formatId(p, n));

describe("matrix/YAML consistency", () => {
  // Feature: ai-agentic-boilerplate, Property 4: Matrix/YAML consistency
  it("Property 4: flags exactly the matrix IDs absent from the YAML key set", () => {
    fc.assert(
      fc.property(
        fc.uniqueArray(idArb, { maxLength: 20 }),
        fc.uniqueArray(idArb, { maxLength: 20 }),
        (matrixIds, yamlKeys) => {
          const keySet = new Set(yamlKeys);
          const missing = checkMatrixConsistency(matrixIds, yamlKeys);

          // Independent expected set: matrix IDs not present as keys.
          const expected = [...new Set(matrixIds)].filter((id) => !keySet.has(id));
          expect(new Set(missing)).toEqual(new Set(expected));

          // Accept iff every matrix ID exists as a YAML key.
          const accepts = missing.length === 0;
          const everyPresent = matrixIds.every((id) => keySet.has(id));
          expect(accepts).toBe(everyPresent);
        },
      ),
      { numRuns: 300 },
    );
  });

  it("extracts unique IDs from a matrix table in first-seen order", () => {
    const md = `
| BR | QA |
|----|----|
| BR-001 | QA-001 |
| BR-002 | QA-001 |
Some prose mentioning OBS-002 and an invalid br-001.
`;
    expect(extractMatrixIds(md)).toEqual(["BR-001", "QA-001", "BR-002", "OBS-002"]);
  });
});
