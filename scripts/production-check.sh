#!/usr/bin/env bash
#
# production-check.sh
# -----------------------------------------------------------------------------
# Purpose:
#   Gate the release stage by checking the production-readiness document
#   (docs/12-production-readiness.md) against the production rules
#   (.ai/rules/production-rules.md) and verifying that its observability
#   signals are wired into the traceability graph.
#
#   Concretely it verifies:
#     1. docs/12-production-readiness.md exists.
#     2. .ai/rules/production-rules.md exists.
#     3. The readiness document references the production rules file.
#     4. The readiness document defines at least one OBS-NNN signal.
#     5. Every OBS-NNN signal named in the document is registered as a key in
#        docs/traceability/requirements.yml (its link exists).
#
#   It prints exactly one definitive outcome line:
#     - "production readiness check passed"
#     - "production readiness check failed"
#
# Usage:
#   ./production-check.sh
#
# Exit codes:
#   0  -> production readiness check passed
#   1  -> production readiness check failed
# -----------------------------------------------------------------------------

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

READINESS_DOC="$REPO_ROOT/docs/12-production-readiness.md"
PROD_RULES="$REPO_ROOT/.ai/rules/production-rules.md"
REQUIREMENTS_YML="$REPO_ROOT/docs/traceability/requirements.yml"

failures=0

fail() {
  echo "[fail] $1"
  failures=$((failures + 1))
}

# 1. Readiness document present.
if [ ! -f "$READINESS_DOC" ]; then
  fail "docs/12-production-readiness.md is missing"
else
  echo "[ ok ] found docs/12-production-readiness.md"
fi

# 2. Production rules present.
if [ ! -f "$PROD_RULES" ]; then
  fail ".ai/rules/production-rules.md is missing"
else
  echo "[ ok ] found .ai/rules/production-rules.md"
fi

# 3. Readiness document references the production rules.
if [ -f "$READINESS_DOC" ]; then
  if grep -q "production-rules.md" "$READINESS_DOC"; then
    echo "[ ok ] readiness document references production-rules.md"
  else
    fail "readiness document does not reference production-rules.md"
  fi
fi

# 4. Readiness document defines at least one OBS-NNN signal.
obs_ids=""
if [ -f "$READINESS_DOC" ]; then
  obs_ids="$(grep -oE 'OBS-[0-9]{3}' "$READINESS_DOC" | sort -u)"
  if [ -n "$obs_ids" ]; then
    echo "[ ok ] readiness document defines OBS signals:" $obs_ids
  else
    fail "readiness document defines no OBS-NNN observability signals"
  fi
fi

# 5. Every OBS signal is registered as a key in requirements.yml.
if [ -n "$obs_ids" ]; then
  if [ ! -f "$REQUIREMENTS_YML" ]; then
    fail "docs/traceability/requirements.yml is missing; cannot verify OBS links"
  else
    for obs in $obs_ids; do
      if grep -qE "^[[:space:]]+${obs}:" "$REQUIREMENTS_YML"; then
        echo "[ ok ] $obs is registered in requirements.yml"
      else
        fail "$obs has no link entry in requirements.yml"
      fi
    done
  fi
fi

echo "-----------------------------------------------------------------------------"
if [ "$failures" -eq 0 ]; then
  echo "production readiness check passed"
  exit 0
else
  echo "production readiness check failed"
  exit 1
fi
