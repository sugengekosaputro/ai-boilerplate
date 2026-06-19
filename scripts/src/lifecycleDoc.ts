/**
 * Lifecycle-document Template / Case Study Example parser (design.md Property 7).
 *
 * Every `docs/NN-*.md` must contain a non-empty "Template" section and a
 * separate, non-empty "Case Study Example" section, and the two must be
 * distinct (neither is contained within the other).
 */

export interface DocSections {
  template: string | null;
  example: string | null;
}

export interface DocCheckResult {
  valid: boolean;
  reasons: string[];
  sections: DocSections;
}

/**
 * Extract the body of a level-2 (`## `) section by heading text, up to the
 * next level-2 heading. Returns null if the heading is not present.
 */
function extractSection(markdown: string, heading: string): string | null {
  const lines = markdown.split(/\r?\n/);
  const target = `## ${heading}`.toLowerCase();
  let start = -1;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().toLowerCase() === target) {
      start = i + 1;
      break;
    }
  }
  if (start === -1) {
    return null;
  }

  const body: string[] = [];
  for (let i = start; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) {
      break;
    }
    body.push(lines[i]);
  }
  return body.join("\n");
}

/** Parse the Template and Case Study Example sections from a lifecycle doc. */
export function parseLifecycleDoc(markdown: string): DocSections {
  return {
    template: extractSection(markdown, "Template"),
    example: extractSection(markdown, "Case Study Example"),
  };
}

function nonEmpty(section: string | null): boolean {
  return section != null && section.trim().length > 0;
}

/**
 * Check the distinct-template-and-example contract.
 *
 * Valid iff both sections are present and non-empty, and they are distinct:
 * neither trimmed body contains the other.
 */
export function checkDocTemplateExample(markdown: string): DocCheckResult {
  const sections = parseLifecycleDoc(markdown);
  const reasons: string[] = [];

  if (!nonEmpty(sections.template)) {
    reasons.push("missing or empty Template section");
  }
  if (!nonEmpty(sections.example)) {
    reasons.push("missing or empty Case Study Example section");
  }

  if (nonEmpty(sections.template) && nonEmpty(sections.example)) {
    const t = (sections.template as string).trim();
    const e = (sections.example as string).trim();
    if (t === e || t.includes(e) || e.includes(t)) {
      reasons.push("Template and Case Study Example are not distinct");
    }
  }

  return { valid: reasons.length === 0, reasons, sections };
}
