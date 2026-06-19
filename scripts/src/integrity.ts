/**
 * Referential-integrity and reverse-link consistency checks over a Model.
 *
 * Two invariants (design.md Property 2):
 *   (a) every ID listed in any `upstream`/`downstream` list exists as a key.
 *   (b) links are bidirectionally consistent: if X.downstream contains Y then
 *       Y.upstream contains X, and vice versa.
 */

import type { Model } from "./model.js";

export type IntegrityIssueKind = "dangling-downstream" | "dangling-upstream" | "asymmetric";

export interface IntegrityIssue {
  kind: IntegrityIssueKind;
  from: string;
  to: string;
  detail: string;
}

/**
 * Collect all referential-integrity and reverse-link issues.
 * An empty result means the model satisfies both invariants.
 */
export function checkIntegrity(model: Model): IntegrityIssue[] {
  const issues: IntegrityIssue[] = [];
  const ids = model.ids;
  const keys = new Set(Object.keys(ids));

  for (const [id, entry] of Object.entries(ids)) {
    for (const down of entry.downstream) {
      if (!keys.has(down)) {
        issues.push({
          kind: "dangling-downstream",
          from: id,
          to: down,
          detail: `${id}.downstream references unknown ID ${down}`,
        });
        continue;
      }
      if (!ids[down].upstream.includes(id)) {
        issues.push({
          kind: "asymmetric",
          from: id,
          to: down,
          detail: `${id}.downstream contains ${down} but ${down}.upstream does not contain ${id}`,
        });
      }
    }

    for (const up of entry.upstream) {
      if (!keys.has(up)) {
        issues.push({
          kind: "dangling-upstream",
          from: id,
          to: up,
          detail: `${id}.upstream references unknown ID ${up}`,
        });
        continue;
      }
      if (!ids[up].downstream.includes(id)) {
        issues.push({
          kind: "asymmetric",
          from: id,
          to: up,
          detail: `${id}.upstream contains ${up} but ${up}.downstream does not contain ${id}`,
        });
      }
    }
  }

  return issues;
}

/** True iff the model has no referential-integrity or consistency issues. */
export function isIntegrityValid(model: Model): boolean {
  return checkIntegrity(model).length === 0;
}
