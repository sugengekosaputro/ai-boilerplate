#!/usr/bin/env bash
#
# run-all-tests.sh
# -----------------------------------------------------------------------------
# Purpose:
#   Run the full automated test suite for the boilerplate. Today the only
#   populated test project is the traceability validation logic layer under
#   scripts/ (Vitest + fast-check). The backend (Spring Boot) and frontend
#   (Angular) trees ship as README-only placeholders, so this script is
#   "placeholder-aware": when a test project is absent it notes and skips it
#   gracefully instead of failing.
#
#   It prints exactly one definitive outcome line:
#     - "all tests passed"  when every present test project passes
#     - "tests failed"      when any present test project fails
#
# Usage:
#   ./run-all-tests.sh
#
# Exit codes:
#   0  -> all tests passed (skipped placeholders do not count as failures)
#   1  -> at least one test project failed
# -----------------------------------------------------------------------------

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

overall_status=0

run_project() {
  # run_project <label> <project-dir> <marker-file>
  label="$1"
  project_dir="$2"
  marker="$3"

  if [ ! -d "$project_dir" ] || [ ! -f "$project_dir/$marker" ]; then
    echo "[skip] $label test project not present (placeholder) - skipping"
    return 0
  fi

  echo "[run ] $label tests"
  ( cd "$project_dir" && npx vitest --run )
  if [ $? -ne 0 ]; then
    echo "[fail] $label tests failed"
    overall_status=1
  else
    echo "[ ok ] $label tests passed"
  fi
}

# 1. Traceability validation logic layer (always present).
run_project "traceability (scripts/)" "$SCRIPT_DIR" "package.json"

# 2. Backend test project (placeholder today: README only, no package/build).
run_project "backend (springboot-app)" "$REPO_ROOT/backend/springboot-app" "pom.xml"

# 3. Frontend test project (placeholder today: README only, no package.json).
run_project "frontend (angular-app)" "$REPO_ROOT/frontend/angular-app" "package.json"

echo "-----------------------------------------------------------------------------"
if [ "$overall_status" -eq 0 ]; then
  echo "all tests passed"
else
  echo "tests failed"
fi

exit "$overall_status"
