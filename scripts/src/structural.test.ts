/**
 * Structural / smoke tests for the shipped boilerplate document package.
 *
 * These run ONCE (not as property loops). They assert that the copyable tree is
 * complete and that each document carries the schema its contract requires:
 *   - directory-tree completeness
 *   - per-document schema presence (SKILL.md headings, lifecycle Owned/Referenced
 *     ID sections, rule Scope + Lifecycle stages, eval criteria + scoring scale)
 *   - entrypoint consistency (3 entrypoints reference .ai/rules|skills|prompts and
 *     list all 5 agents)
 *   - placeholder scaffolds are README-only (no source files)
 *   - English-only directory/file names
 *   - the Case Study covers the full 12-prefix set
 *   - every shell script carries a purpose/usage header comment
 */

import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

import { loadModel } from "./model.js";
import { missingPrefixes } from "./coverage.js";
import { PREFIXES } from "./ids.js";

const here = path.dirname(fileURLToPath(import.meta.url));
// src/ -> scripts/ -> repo root
const ROOT = path.resolve(here, "..", "..");

function read(rel: string): string {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}
function exists(rel: string): boolean {
  return fs.existsSync(path.join(ROOT, rel));
}

const SKILL_NAMES = [
  "prd-generator",
  "mvp-breakdown",
  "technical-design",
  "db-review",
  "feature-implementation",
  "code-review",
  "production-readiness",
];

const LIFECYCLE_DOCS = [
  "00-project-brief.md",
  "01-business-analysis.md",
  "02-prd.md",
  "03-mvp-scope.md",
  "04-domain-model.md",
  "05-user-stories.md",
  "06-nfr.md",
  "07-architecture.md",
  "08-api-contract.md",
  "09-db-design.md",
  "10-implementation-plan.md",
  "11-test-plan.md",
  "12-production-readiness.md",
];

const RULE_FILES = [
  "engineering-principles.md",
  "springboot-rules.md",
  "angular-rules.md",
  "postgresql-rules.md",
  "production-rules.md",
];

const EVAL_FILES = [
  "requirement-quality-rubric.md",
  "technical-design-rubric.md",
  "code-review-rubric.md",
  "production-readiness-rubric.md",
];

const PROMPT_FILES = [
  "01-discovery.md",
  "02-prd.md",
  "03-technical-design.md",
  "04-implementation.md",
  "05-review.md",
  "06-release.md",
];

const ENTRYPOINTS = ["AGENTS.md", "CLAUDE.md", "GEMINI.md"];

const SHELL_SCRIPTS = [
  "validate-traceability.sh",
  "run-all-tests.sh",
  "production-check.sh",
];

describe("structural: directory-tree completeness", () => {
  it("contains the top-level directories and root files", () => {
    for (const dir of [
      ".ai/rules",
      ".ai/skills",
      ".ai/prompts",
      ".ai/evals",
      "docs/adr",
      "docs/traceability",
      "backend/springboot-app",
      "frontend/angular-app",
      "infra/docker",
      "infra/ci",
      "infra/k8s",
      "scripts",
    ]) {
      expect(exists(dir), `missing directory ${dir}`).toBe(true);
    }
    expect(exists("README.md")).toBe(true);
    expect(exists(".ai/README.md")).toBe(true);
    expect(exists(".ai/agents.md")).toBe(true);
  });

  it("contains every skill, rule, eval, prompt, and lifecycle document", () => {
    for (const s of SKILL_NAMES) {
      expect(exists(`.ai/skills/${s}/SKILL.md`), `missing skill ${s}`).toBe(true);
    }
    for (const r of RULE_FILES) {
      expect(exists(`.ai/rules/${r}`), `missing rule ${r}`).toBe(true);
    }
    for (const e of EVAL_FILES) {
      expect(exists(`.ai/evals/${e}`), `missing eval ${e}`).toBe(true);
    }
    for (const p of PROMPT_FILES) {
      expect(exists(`.ai/prompts/${p}`), `missing prompt ${p}`).toBe(true);
    }
    for (const d of LIFECYCLE_DOCS) {
      expect(exists(`docs/${d}`), `missing lifecycle doc ${d}`).toBe(true);
    }
    expect(exists("docs/traceability/requirements.yml")).toBe(true);
    expect(exists("docs/traceability/traceability-matrix.md")).toBe(true);
  });
});

describe("structural: per-document schema presence", () => {
  it("every SKILL.md carries the required headings", () => {
    const required = [
      "## Purpose",
      "## Inputs",
      "## Outputs",
      "## Traceable IDs",
      "## Lifecycle stage",
      "## Linked Prompt",
      "## Linked Eval",
      "## Procedure",
    ];
    for (const s of SKILL_NAMES) {
      const text = read(`.ai/skills/${s}/SKILL.md`);
      for (const h of required) {
        expect(text.includes(h), `${s}/SKILL.md missing "${h}"`).toBe(true);
      }
    }
  });

  it("every lifecycle doc declares Owned and Referenced ID sections plus Template/Example", () => {
    for (const d of LIFECYCLE_DOCS) {
      const text = read(`docs/${d}`);
      expect(/Owned Traceable_ID types/i.test(text), `${d} missing Owned IDs section`).toBe(true);
      expect(/Referenced Traceable_ID types/i.test(text), `${d} missing Referenced IDs section`).toBe(true);
      expect(text.includes("## Template"), `${d} missing Template section`).toBe(true);
      expect(text.includes("## Case Study Example"), `${d} missing Case Study Example section`).toBe(true);
    }
  });

  it("every rule file declares Scope and Lifecycle stages", () => {
    for (const r of RULE_FILES) {
      const text = read(`.ai/rules/${r}`);
      expect(text.includes("## Scope"), `${r} missing Scope`).toBe(true);
      expect(text.includes("## Lifecycle stages"), `${r} missing Lifecycle stages`).toBe(true);
      expect(text.includes("## Constraints"), `${r} missing Constraints`).toBe(true);
    }
  });

  it("every eval rubric declares criteria and a scoring scale", () => {
    for (const e of EVAL_FILES) {
      const text = read(`.ai/evals/${e}`);
      expect(/scoring scale/i.test(text), `${e} missing scoring scale`).toBe(true);
      expect(/## Criteria/i.test(text), `${e} missing Criteria`).toBe(true);
    }
  });
});

describe("structural: entrypoint consistency", () => {
  const agents = ["Business Analyst", "Product Manager", "Architect", "Implementer", "Reviewer/QA"];
  it("all three entrypoints reference .ai/rules, .ai/skills, .ai/prompts and list the 5 agents", () => {
    for (const ep of ENTRYPOINTS) {
      const text = read(ep);
      expect(text.includes(".ai/rules/"), `${ep} missing .ai/rules reference`).toBe(true);
      expect(text.includes(".ai/skills/"), `${ep} missing .ai/skills reference`).toBe(true);
      expect(text.includes(".ai/prompts/"), `${ep} missing .ai/prompts reference`).toBe(true);
      for (const a of agents) {
        expect(text.includes(a), `${ep} missing agent "${a}"`).toBe(true);
      }
    }
  });
});

describe("structural: placeholder scaffolds are README-only", () => {
  it("backend/frontend/infra scaffolds contain only README files", () => {
    const scaffolds = [
      "backend/springboot-app",
      "frontend/angular-app",
      "infra/docker",
      "infra/ci",
      "infra/k8s",
    ];
    for (const dir of scaffolds) {
      const entries = fs.readdirSync(path.join(ROOT, dir));
      for (const entry of entries) {
        expect(/readme/i.test(entry), `${dir} contains non-README file ${entry}`).toBe(true);
      }
    }
  });
});

describe("structural: English-only names and full prefix set", () => {
  it("all names under .ai/ and docs/ are ASCII (English)", () => {
    const ascii = /^[\x00-\x7F]*$/;
    const walk = (rel: string) => {
      for (const entry of fs.readdirSync(path.join(ROOT, rel))) {
        expect(ascii.test(entry), `non-ASCII name: ${rel}/${entry}`).toBe(true);
        const full = path.join(ROOT, rel, entry);
        if (fs.statSync(full).isDirectory()) {
          walk(path.join(rel, entry));
        }
      }
    };
    walk(".ai");
    walk("docs");
  });

  it("the Case Study covers all 12 prefixes", () => {
    const loaded = loadModel(read("docs/traceability/requirements.yml"));
    expect(loaded.ok).toBe(true);
    expect(missingPrefixes(loaded.model!)).toEqual([]);
    // sanity: the prefix list itself is exactly 12 entries
    expect(PREFIXES.length).toBe(12);
  });
});

describe("structural: shell scripts carry a purpose/usage header", () => {
  it("each script starts with a shebang and documents Purpose + Usage", () => {
    for (const s of SHELL_SCRIPTS) {
      const text = read(`scripts/${s}`);
      expect(text.startsWith("#!"), `${s} missing shebang`).toBe(true);
      expect(/Purpose:/i.test(text), `${s} missing Purpose header`).toBe(true);
      expect(/Usage:/i.test(text), `${s} missing Usage header`).toBe(true);
    }
  });
});
