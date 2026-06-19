import { describe, it, expect } from "vitest";
import fc from "fast-check";
import { checkDocTemplateExample, parseLifecycleDoc } from "./lifecycleDoc.js";

// Body text that never contains '#', so it can never accidentally introduce a
// new level-2 heading and confuse section extraction.
const bodyText = fc.string({
  unit: fc.constantFrom("a", "b", "c", " ", "\n", ".", "1", "-"),
  maxLength: 30,
});

function buildDoc(templateBody: string, exampleBody: string): string {
  return [
    "# 0X — Some Lifecycle Document",
    "",
    "## Purpose",
    "Explain the stage.",
    "",
    "## Template",
    templateBody,
    "",
    "## Case Study Example",
    exampleBody,
    "",
  ].join("\n");
}

function expectedValid(templateBody: string, exampleBody: string): boolean {
  const t = templateBody.trim();
  const e = exampleBody.trim();
  if (t.length === 0 || e.length === 0) return false;
  if (t === e || t.includes(e) || e.includes(t)) return false;
  return true;
}

describe("every lifecycle document has a distinct template and example", () => {
  // Feature: ai-agentic-boilerplate, Property 7: Every lifecycle document has a distinct template and example
  it("Property 7: valid iff both sections are non-empty and distinct", () => {
    fc.assert(
      fc.property(bodyText, bodyText, (templateBody, exampleBody) => {
        const doc = buildDoc(templateBody, exampleBody);
        const result = checkDocTemplateExample(doc);
        expect(result.valid).toBe(expectedValid(templateBody, exampleBody));
        if (result.valid) {
          expect(result.sections.template!.trim().length).toBeGreaterThan(0);
          expect(result.sections.example!.trim().length).toBeGreaterThan(0);
          expect(result.sections.template!.trim()).not.toBe(result.sections.example!.trim());
        }
      }),
      { numRuns: 200 },
    );
  });

  it("returns null sections when a heading is absent", () => {
    const doc = "# Title\n\n## Template\nonly a template\n";
    const sections = parseLifecycleDoc(doc);
    expect(sections.template?.trim()).toBe("only a template");
    expect(sections.example).toBeNull();
    expect(checkDocTemplateExample(doc).valid).toBe(false);
  });
});
