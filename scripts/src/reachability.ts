/**
 * BR -> QA reachability over the downstream link graph (design.md Property 3).
 *
 * The traceability invariant of interest: every `BR` must reach at least one
 * `QA` by following downstream links. A `BR` from which no `QA` is reachable
 * is reported as a gap.
 *
 * Two implementations live here:
 *   - `findReachabilityGaps`  : the production check (iterative BFS, cycle-safe).
 *   - `referenceReachableQAs` : a deliberately independent reference using
 *     transitive-closure fixpoint iteration, used for model-based comparison.
 */

import type { Model } from "./model.js";
import { prefixOf } from "./ids.js";

/**
 * Production reachability check: returns the sorted list of `BR` IDs from
 * which no `QA` is reachable via downstream links. Cycle-safe via a visited
 * set, so cyclic graphs terminate.
 */
export function findReachabilityGaps(model: Model): string[] {
  const ids = model.ids;
  const gaps: string[] = [];

  for (const [id, entry] of Object.entries(ids)) {
    if (prefixOf(id) !== "BR") {
      continue;
    }
    if (!reachesQA(model, id, entry.downstream)) {
      gaps.push(id);
    }
  }

  return gaps.sort();
}

/** BFS from the given start frontier; true if any reachable node is a QA. */
function reachesQA(model: Model, _start: string, frontier: string[]): boolean {
  const visited = new Set<string>();
  const queue = [...frontier];

  while (queue.length > 0) {
    const node = queue.shift() as string;
    if (visited.has(node)) {
      continue;
    }
    visited.add(node);

    if (prefixOf(node) === "QA") {
      return true;
    }
    const entry = model.ids[node];
    if (entry) {
      for (const next of entry.downstream) {
        if (!visited.has(next)) {
          queue.push(next);
        }
      }
    }
  }

  return false;
}

/**
 * Independent reference implementation for model-based testing.
 *
 * Computes, for every node, the set of nodes reachable via downstream links
 * (>= 1 hop) by repeatedly relaxing the reachability sets until they reach a
 * fixpoint. This is intentionally a different algorithm from the BFS above so
 * the two can be cross-checked over many generated graphs.
 *
 * Returns a map from node ID to the set of reachable node IDs.
 */
export function referenceReachability(model: Model): Map<string, Set<string>> {
  const ids = Object.keys(model.ids);
  const reach = new Map<string, Set<string>>();

  // Seed with direct downstream edges (existing keys only).
  for (const id of ids) {
    const set = new Set<string>();
    for (const d of model.ids[id].downstream) {
      if (model.ids[d]) {
        set.add(d);
      }
    }
    reach.set(id, set);
  }

  // Fixpoint: a node reaches everything its direct successors reach.
  let changed = true;
  while (changed) {
    changed = false;
    for (const id of ids) {
      const set = reach.get(id) as Set<string>;
      for (const succ of [...set]) {
        const succSet = reach.get(succ);
        if (!succSet) {
          continue;
        }
        for (const r of succSet) {
          if (!set.has(r)) {
            set.add(r);
            changed = true;
          }
        }
      }
    }
  }

  return reach;
}

/**
 * Independent reference for the gap set: `BR` IDs whose reachable set contains
 * no `QA`. Mirrors `findReachabilityGaps` via a different algorithm.
 */
export function referenceReachabilityGaps(model: Model): string[] {
  const reach = referenceReachability(model);
  const gaps: string[] = [];

  for (const id of Object.keys(model.ids)) {
    if (prefixOf(id) !== "BR") {
      continue;
    }
    const reachable = reach.get(id) as Set<string>;
    let hasQA = false;
    for (const r of reachable) {
      if (prefixOf(r) === "QA") {
        hasQA = true;
        break;
      }
    }
    if (!hasQA) {
      gaps.push(id);
    }
  }

  return gaps.sort();
}
