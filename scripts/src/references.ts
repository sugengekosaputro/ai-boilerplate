/**
 * File-reference resolver (design.md Property 5).
 *
 * A reference is BROKEN if and only if:
 *   - it is not repository-relative (it is absolute, or carries a URL scheme), OR
 *   - it resolves to a path that does not exist within the package (including
 *     paths that escape the package root via `../`).
 *
 * A reference that is both repo-relative and resolves to an existing path
 * inside the package is never reported.
 */

import * as path from "node:path";

export type BrokenReason = "url-scheme" | "absolute" | "escapes-package" | "missing";

export interface RefResult {
  ref: string;
  broken: boolean;
  reason?: BrokenReason;
}

// Matches an RFC-3986-style scheme prefix, e.g. https:, mailto:, ftp:.
const URL_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

/** True iff `ref` carries a URL scheme such as `https://` or `mailto:`. */
export function hasUrlScheme(ref: string): boolean {
  return URL_SCHEME.test(ref);
}

/** True iff `ref` is an absolute filesystem path. */
export function isAbsolute(ref: string): boolean {
  return path.isAbsolute(ref);
}

/** True iff `ref` is repository-relative (neither absolute nor URL-schemed). */
export function isRepoRelative(ref: string): boolean {
  return !hasUrlScheme(ref) && !isAbsolute(ref);
}

/**
 * Classify a single reference.
 *
 * @param ref          the reference string as written in a document
 * @param packageRoot  absolute path of the package root
 * @param exists       predicate answering whether an absolute path exists
 */
export function classifyReference(
  ref: string,
  packageRoot: string,
  exists: (absPath: string) => boolean,
): RefResult {
  // Strip any in-document anchor (e.g. "file.md#section") before resolving.
  const withoutAnchor = ref.split("#")[0];

  if (hasUrlScheme(withoutAnchor)) {
    return { ref, broken: true, reason: "url-scheme" };
  }
  if (isAbsolute(withoutAnchor)) {
    return { ref, broken: true, reason: "absolute" };
  }
  if (withoutAnchor === "") {
    // A pure anchor ("#section") points within the same file; treat as valid.
    return { ref, broken: false };
  }

  const root = path.resolve(packageRoot);
  const resolved = path.resolve(root, withoutAnchor);

  // Reject paths that escape the package root.
  const rel = path.relative(root, resolved);
  if (rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
    return { ref, broken: true, reason: "escapes-package" };
  }

  if (!exists(resolved)) {
    return { ref, broken: true, reason: "missing" };
  }

  return { ref, broken: false };
}

/** Classify many references; returns only the broken ones. */
export function findBrokenReferences(
  refs: Iterable<string>,
  packageRoot: string,
  exists: (absPath: string) => boolean,
): RefResult[] {
  const broken: RefResult[] = [];
  for (const ref of refs) {
    const result = classifyReference(ref, packageRoot, exists);
    if (result.broken) {
      broken.push(result);
    }
  }
  return broken;
}
