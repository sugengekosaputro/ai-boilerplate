/**
 * In-memory traceability model plus a YAML loader and serializer.
 *
 * The loader parses `docs/traceability/requirements.yml` into a `Model`.
 * Parse errors are surfaced with location (line/column when available) so the
 * caller can short-circuit dependent checks on invalid YAML.
 *
 * See design.md "`requirements.yml` Schema" and Property 9 (round-trip).
 */

import yaml from "js-yaml";

export interface Entry {
  title: string;
  type: string;
  stage: string;
  owner: string;
  source: string;
  upstream: string[];
  downstream: string[];
}

export interface Model {
  version: number;
  ids: Record<string, Entry>;
}

export interface ParseError {
  message: string;
  line?: number;
  column?: number;
}

export interface LoadResult {
  ok: boolean;
  model?: Model;
  error?: ParseError;
}

function asStringArray(value: unknown): string[] {
  if (value == null) {
    return [];
  }
  if (Array.isArray(value)) {
    return value.map((v) => String(v));
  }
  // A scalar was provided where a list was expected; treat as single-element.
  return [String(value)];
}

function normalizeEntry(raw: Record<string, unknown>): Entry {
  return {
    title: raw.title == null ? "" : String(raw.title),
    type: raw.type == null ? "" : String(raw.type),
    stage: raw.stage == null ? "" : String(raw.stage),
    owner: raw.owner == null ? "" : String(raw.owner),
    source: raw.source == null ? "" : String(raw.source),
    upstream: asStringArray(raw.upstream),
    downstream: asStringArray(raw.downstream),
  };
}

/**
 * Parse YAML text into a traceability Model.
 *
 * On a YAML syntax error returns `{ ok: false, error }` with location info so
 * the aggregate validator can report the root cause and abort link checks.
 */
export function loadModel(yamlText: string): LoadResult {
  let doc: unknown;
  try {
    doc = yaml.load(yamlText);
  } catch (err) {
    const e = err as { message?: string; mark?: { line: number; column: number } };
    return {
      ok: false,
      error: {
        message: e.message ?? "Invalid YAML",
        // js-yaml marks are zero-based; present them one-based for humans.
        line: e.mark ? e.mark.line + 1 : undefined,
        column: e.mark ? e.mark.column + 1 : undefined,
      },
    };
  }

  if (doc == null || typeof doc !== "object") {
    return { ok: false, error: { message: "requirements.yml is empty or not a mapping" } };
  }

  const root = doc as Record<string, unknown>;
  const versionRaw = root.version;
  const version = typeof versionRaw === "number" ? versionRaw : Number(versionRaw ?? 0);

  const idsRaw = root.ids;
  if (idsRaw != null && typeof idsRaw !== "object") {
    return { ok: false, error: { message: "`ids` must be a mapping of Traceable IDs" } };
  }

  const ids: Record<string, Entry> = {};
  if (idsRaw && typeof idsRaw === "object") {
    for (const [key, value] of Object.entries(idsRaw as Record<string, unknown>)) {
      const entryRaw =
        value && typeof value === "object" ? (value as Record<string, unknown>) : {};
      ids[key] = normalizeEntry(entryRaw);
    }
  }

  return { ok: true, model: { version, ids } };
}

/**
 * Serialize a Model back into YAML text.
 *
 * Uses a stable, parseable dump so that `loadModel(serializeModel(m))` yields
 * an equivalent model (Property 9).
 */
export function serializeModel(model: Model): string {
  return yaml.dump(
    { version: model.version, ids: model.ids },
    { noRefs: true, lineWidth: -1, sortKeys: false },
  );
}
