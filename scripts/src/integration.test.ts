/**
 * Integration tests that run the real shell scripts against the shipped
 * Case Study data and assert the definitive outcomes.
 *
 *   - validate-traceability.sh on the shipped requirements.yml +
 *     traceability-matrix.md must exit 0 and print "no gaps detected".
 *   - production-check.sh on docs/12-production-readiness.md must exit 0 and
 *     print "production readiness check passed".
 *
 * These execute the scripts via bash (run once, not as property loops).
 */

import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SCRIPTS_DIR = path.resolve(here, "..");

function runScript(name: string): { status: number; stdout: string; stderr: string } {
  const result = spawnSync("bash", [path.join(SCRIPTS_DIR, name)], {
    cwd: SCRIPTS_DIR,
    encoding: "utf8",
    timeout: 120000,
  });
  return {
    status: result.status ?? -1,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
  };
}

describe("integration: validate-traceability.sh on shipped Case Study", () => {
  it("exits 0 and reports 'no gaps detected'", () => {
    const { status, stdout } = runScript("validate-traceability.sh");
    const lines = stdout.trim().split(/\r?\n/);
    // The single definitive outcome line is the last line of output.
    expect(lines[lines.length - 1]).toBe("no gaps detected");
    expect(status).toBe(0);
  });
});

describe("integration: production-check.sh on the Case Study", () => {
  it("exits 0 and reports a clean pass", () => {
    const { status, stdout } = runScript("production-check.sh");
    expect(stdout).toContain("production readiness check passed");
    expect(status).toBe(0);
  });
});
