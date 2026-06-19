/**
 * CLI entry module invoked by scripts/validate-traceability.sh.
 *
 * Reads the shipped traceability data from the package, runs the aggregate
 * validator, prints exactly one definitive outcome line (plus an itemized gap
 * list when gaps exist), and exits 0 on success / non-zero on any gap.
 *
 * Usage:  tsx src/cli.ts [packageRoot]
 *   packageRoot defaults to the boilerplate root (two levels above this file).
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

import { validate, renderOutcome } from "./validator.js";

function main(argv: string[]): number {
  const here = path.dirname(fileURLToPath(import.meta.url));
  // src/ -> scripts/ -> package root
  const defaultRoot = path.resolve(here, "..", "..");
  const packageRoot = argv[2] ? path.resolve(argv[2]) : defaultRoot;

  const yamlPath = path.join(packageRoot, "docs", "traceability", "requirements.yml");
  const matrixPath = path.join(packageRoot, "docs", "traceability", "traceability-matrix.md");

  if (!fs.existsSync(yamlPath)) {
    console.error(`Cannot find requirements.yml at ${yamlPath}`);
    console.log("gaps detected");
    return 1;
  }

  const yamlText = fs.readFileSync(yamlPath, "utf8");
  const matrixText = fs.existsSync(matrixPath) ? fs.readFileSync(matrixPath, "utf8") : undefined;

  const outcome = validate({
    yamlText,
    matrixText,
    packageRoot,
    exists: (p: string) => fs.existsSync(p),
  });

  console.log(renderOutcome(outcome));
  return outcome.exitCode;
}

process.exit(main(process.argv));
