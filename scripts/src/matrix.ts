/**
 * Matrix / YAML consistency check (design.md Property 4).
 *
 * Extract Traceable IDs from `traceability-matrix.md` and compare them against
 * the keys present in `requirements.yml`. Any matrix ID absent from the YAML
 * key set is flagged.
 */

import { ID_REGEX } from "./ids.js";

// Global form of the ID regex for scanning free text.
const ID_SCAN = /\b(?:BR|PRD|US|AC|NFR|ADR|API|DB|BE|FE|QA|OBS)-[0-9]{3}\b/g;

/**
 * Extract every Traceable ID that appears in the matrix markdown.
 * Returns unique IDs in first-seen order.
 */
export function extractMatrixIds(markdown: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const match of markdown.matchAll(ID_SCAN)) {
    const id = match[0];
    if (ID_REGEX.test(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

/**
 * Return the matrix IDs that are NOT present as keys in the YAML model.
 * An empty result means the matrix and YAML key sets are consistent.
 */
export function checkMatrixConsistency(
  matrixIds: Iterable<string>,
  yamlKeys: Iterable<string>,
): string[] {
  const keys = new Set(yamlKeys);
  const missing: string[] = [];
  const seen = new Set<string>();
  for (const id of matrixIds) {
    if (!keys.has(id) && !seen.has(id)) {
      seen.add(id);
      missing.push(id);
    }
  }
  return missing;
}
