/**
 * Case Study prefix-coverage check (design.md Property 8).
 *
 * The threaded Case Study must produce at least one ID for every one of the
 * 12 defined prefixes. This module extracts the prefixes present among the
 * YAML keys and verifies the set is a superset of all 12.
 */

import type { Model } from "./model.js";
import { PREFIXES, prefixOf } from "./ids.js";

/** The set of valid prefixes present among the model's keys. */
export function presentPrefixes(model: Model): Set<string> {
  const present = new Set<string>();
  for (const id of Object.keys(model.ids)) {
    const p = prefixOf(id);
    if (p) {
      present.add(p);
    }
  }
  return present;
}

/**
 * Return the defined prefixes that are NOT covered by the Case Study.
 * An empty result means all 12 prefixes are represented.
 */
export function missingPrefixes(model: Model): string[] {
  const present = presentPrefixes(model);
  return PREFIXES.filter((p) => !present.has(p));
}
