/**
 * Aggregate validator and definitive-outcome reporter (design.md Property 6).
 *
 * The validator emits EXACTLY ONE outcome:
 *   - no gaps  -> exit code 0, outcome line "no gaps detected", empty gap list
 *   - any gap  -> non-zero exit code, outcome line "gaps detected", a
 *                 non-empty enumerated gap list
 *
 * The two outcomes are mutually exclusive and exhaustive, and the chosen
 * outcome matches whether gaps actually exist.
 */

import type { Model } from "./model.js";
import { loadModel } from "./model.js";
import { ID_REGEX, prefixOf } from "./ids.js";
import { checkIntegrity } from "./integrity.js";
import { findReachabilityGaps } from "./reachability.js";
import { extractMatrixIds, checkMatrixConsistency } from "./matrix.js";
import { classifyReference } from "./references.js";
import { missingPrefixes } from "./coverage.js";

export const NO_GAPS_LINE = "no gaps detected";
export const GAPS_LINE = "gaps detected";

export type GapKind =
  | "yaml-parse"
  | "malformed-id"
  | "type-mismatch"
  | "dangling-link"
  | "asymmetric-link"
  | "reachability"
  | "matrix-consistency"
  | "broken-reference"
  | "missing-prefix";

export interface Gap {
  kind: GapKind;
  detail: string;
}

export interface Outcome {
  exitCode: number;
  outcomeLine: string;
  gaps: Gap[];
}

/**
 * Build the definitive outcome from a list of gaps. This is the single point
 * that guarantees the Property 6 contract.
 */
export function buildOutcome(gaps: Gap[]): Outcome {
  if (gaps.length === 0) {
    return { exitCode: 0, outcomeLine: NO_GAPS_LINE, gaps: [] };
  }
  return { exitCode: 1, outcomeLine: GAPS_LINE, gaps };
}

export interface ValidateInputs {
  yamlText: string;
  matrixText?: string;
  packageRoot?: string;
  exists?: (absPath: string) => boolean;
  /** Documents to check for distinct template/example, keyed by label. */
  // (Lifecycle doc checks are wired via the structural suite; kept out here.)
}

/**
 * Run the full set of traceability checks and return the definitive outcome.
 *
 * A YAML parse failure short-circuits all dependent checks and is reported as
 * the single root-cause gap.
 */
export function validate(inputs: ValidateInputs): Outcome {
  const loaded = loadModel(inputs.yamlText);
  if (!loaded.ok || !loaded.model) {
    const loc =
      loaded.error?.line != null
        ? ` (line ${loaded.error.line}${loaded.error.column != null ? `, column ${loaded.error.column}` : ""})`
        : "";
    return buildOutcome([
      { kind: "yaml-parse", detail: `Invalid requirements.yml: ${loaded.error?.message ?? "parse error"}${loc}` },
    ]);
  }

  const model = loaded.model;
  const gaps: Gap[] = [];

  gaps.push(...idFormatGaps(model));
  gaps.push(...integrityGaps(model));
  gaps.push(...reachabilityGaps(model));
  gaps.push(...prefixGaps(model));

  if (inputs.matrixText != null) {
    gaps.push(...matrixGaps(model, inputs.matrixText));
  }
  if (inputs.packageRoot != null && inputs.exists != null) {
    gaps.push(...referenceGaps(model, inputs.packageRoot, inputs.exists));
  }

  return buildOutcome(gaps);
}

function idFormatGaps(model: Model): Gap[] {
  const gaps: Gap[] = [];
  for (const [id, entry] of Object.entries(model.ids)) {
    if (!ID_REGEX.test(id)) {
      gaps.push({ kind: "malformed-id", detail: `Key "${id}" is not a valid Traceable ID` });
      continue;
    }
    const prefix = prefixOf(id);
    if (entry.type !== prefix) {
      gaps.push({
        kind: "type-mismatch",
        detail: `${id}.type is "${entry.type}" but the key prefix is "${prefix}"`,
      });
    }
  }
  return gaps;
}

function integrityGaps(model: Model): Gap[] {
  return checkIntegrity(model).map((issue) => ({
    kind: issue.kind === "asymmetric" ? ("asymmetric-link" as const) : ("dangling-link" as const),
    detail: issue.detail,
  }));
}

function reachabilityGaps(model: Model): Gap[] {
  return findReachabilityGaps(model).map((br) => ({
    kind: "reachability" as const,
    detail: `${br} does not reach any QA via downstream links`,
  }));
}

function prefixGaps(model: Model): Gap[] {
  return missingPrefixes(model).map((p) => ({
    kind: "missing-prefix" as const,
    detail: `Case Study has no example ID for prefix ${p}`,
  }));
}

function matrixGaps(model: Model, matrixText: string): Gap[] {
  const matrixIds = extractMatrixIds(matrixText);
  const missing = checkMatrixConsistency(matrixIds, Object.keys(model.ids));
  return missing.map((id) => ({
    kind: "matrix-consistency" as const,
    detail: `Matrix ID ${id} is absent from requirements.yml`,
  }));
}

function referenceGaps(
  model: Model,
  packageRoot: string,
  exists: (absPath: string) => boolean,
): Gap[] {
  const gaps: Gap[] = [];
  for (const [id, entry] of Object.entries(model.ids)) {
    if (entry.source === "") {
      continue;
    }
    const result = classifyReference(entry.source, packageRoot, exists);
    if (result.broken) {
      gaps.push({
        kind: "broken-reference",
        detail: `${id}.source "${entry.source}" is broken (${result.reason})`,
      });
    }
  }
  return gaps;
}

/** Render an outcome as the canonical multi-line report. */
export function renderOutcome(outcome: Outcome): string {
  const lines: string[] = [];
  if (outcome.gaps.length > 0) {
    lines.push(`Found ${outcome.gaps.length} gap(s):`);
    for (const gap of outcome.gaps) {
      lines.push(`  - [${gap.kind}] ${gap.detail}`);
    }
  }
  lines.push(outcome.outcomeLine);
  return lines.join("\n");
}
