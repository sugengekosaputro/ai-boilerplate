#!/usr/bin/env bash
#
# validate-traceability.sh
# -----------------------------------------------------------------------------
# Purpose:
#   Thin shell wrapper around the TypeScript/Node traceability validator
#   (scripts/src/cli.ts). It runs every traceability check (ID format,
#   referential integrity, reverse-link symmetry, BR->QA reachability,
#   matrix/YAML consistency, file-reference resolution, and Case Study prefix
#   coverage) against the shipped docs/traceability/requirements.yml and
#   docs/traceability/traceability-matrix.md.
#
#   It forwards BOTH the validator's exit code and its single definitive
#   outcome line:
#     - exit 0 + "no gaps detected"   when the traceability graph is complete
#     - non-zero + "gaps detected"    (plus an enumerated gap list) otherwise
#
# Usage:
#   ./validate-traceability.sh [packageRoot]
#
#   packageRoot (optional) overrides the boilerplate root that holds the
#   docs/traceability/ data. Defaults to the repository root (the parent of
#   this scripts/ directory).
#
# Exit codes:
#   0  -> no gaps detected
#   1+ -> gaps detected (or the validator could not run)
# -----------------------------------------------------------------------------

# Do not use `set -e` here: we must capture the validator's exit code and
# forward it deliberately rather than aborting on the first non-zero status.
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Resolve a TypeScript runner: prefer the locally installed tsx binary, then
# fall back to npx.
if [ -x "$SCRIPT_DIR/node_modules/.bin/tsx" ]; then
  RUNNER="$SCRIPT_DIR/node_modules/.bin/tsx"
elif command -v npx >/dev/null 2>&1; then
  RUNNER="npx --yes tsx"
else
  echo "Cannot find a TypeScript runner (tsx). Run 'npm install' in scripts/ first." >&2
  echo "gaps detected"
  exit 1
fi

# Forward any optional packageRoot argument straight through to the CLI.
# shellcheck disable=SC2086
$RUNNER "$SCRIPT_DIR/src/cli.ts" "$@"
status=$?

exit "$status"
