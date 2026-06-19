import { describe, it, expect } from "vitest";
import fc from "fast-check";
import * as path from "node:path";
import { classifyReference } from "./references.js";

const ROOT = "/pkg";

const comp = fc.constantFrom("a", "b", "c", "d", "docs", "sub", "x.md", "y.md", "z.md");
const relPath = fc.array(comp, { minLength: 1, maxLength: 3 }).map((parts) => parts.join("/"));

const refArb = fc.oneof(
  relPath, // ordinary repo-relative path (may or may not exist)
  relPath.map((p) => `../${p}`), // escapes the package
  relPath.map((p) => `/${p}`), // absolute
  relPath.map((p) => `https://example.com/${p}`), // URL scheme
  relPath.map((p) => `mailto:${p}`), // another URL scheme
);

/** Independent reference: does Property 5 say this ref is broken? */
function expectedBroken(ref: string, existsSet: Set<string>): boolean {
  const noAnchor = ref.split("#")[0];
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(noAnchor)) return true; // URL scheme
  if (path.isAbsolute(noAnchor)) return true; // absolute
  if (noAnchor === "") return false; // pure anchor
  const resolved = path.resolve(ROOT, noAnchor);
  const rel = path.relative(ROOT, resolved);
  if (rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return true;
  return !existsSet.has(resolved);
}

describe("no broken file references", () => {
  // Feature: ai-agentic-boilerplate, Property 5: No broken file references
  it("Property 5: a ref is broken iff non-repo-relative or it does not exist in the package", () => {
    fc.assert(
      fc.property(
        fc.uniqueArray(relPath, { maxLength: 8 }),
        fc.array(refArb, { maxLength: 10 }),
        (existingRel, refs) => {
          const existsSet = new Set(existingRel.map((p) => path.resolve(ROOT, p)));
          const exists = (abs: string) => existsSet.has(abs);
          for (const ref of refs) {
            const result = classifyReference(ref, ROOT, exists);
            expect(result.broken).toBe(expectedBroken(ref, existsSet));
          }
        },
      ),
      { numRuns: 300 },
    );
  });
});

// Reference resolver unit / example tests (task 8.16).
describe("reference resolver edge cases", () => {
  const existsSet = new Set([path.resolve(ROOT, "docs/x.md"), path.resolve(ROOT, "docs/sub/y.md")]);
  const exists = (abs: string) => existsSet.has(abs);

  it("flags an https:// scheme reference as broken", () => {
    const r = classifyReference("https://example.com/page", ROOT, exists);
    expect(r.broken).toBe(true);
    expect(r.reason).toBe("url-scheme");
  });

  it("flags a ../ path that escapes the package as broken", () => {
    const r = classifyReference("../outside/secret.md", ROOT, exists);
    expect(r.broken).toBe(true);
    expect(r.reason).toBe("escapes-package");
  });

  it("flags an absolute path as broken", () => {
    const r = classifyReference("/etc/passwd", ROOT, exists);
    expect(r.broken).toBe(true);
    expect(r.reason).toBe("absolute");
  });

  it("accepts a valid nested relative path that exists", () => {
    expect(classifyReference("docs/x.md", ROOT, exists).broken).toBe(false);
    expect(classifyReference("docs/sub/y.md", ROOT, exists).broken).toBe(false);
  });

  it("flags a repo-relative path that does not exist as missing", () => {
    const r = classifyReference("docs/missing.md", ROOT, exists);
    expect(r.broken).toBe(true);
    expect(r.reason).toBe("missing");
  });
});
