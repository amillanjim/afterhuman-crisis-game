#!/usr/bin/env bash
# Run the deterministic checks for the factory skills.
set -uo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/agent-skills" || exit 1

# Without jq the hook tests skip cases and still pass.
for tool in node jq; do
  command -v "$tool" >/dev/null || { echo "error: $tool is required" >&2; exit 1; }
done

logs="$(mktemp -d)"
trap 'rm -rf "$logs"' EXIT
names=()
pids=()

# The checks are independent, so run them together.
start() {
  local name="$1"
  shift
  "$@" >"$logs/$name" 2>&1 &
  names+=("$name")
  pids+=("$!")
}

for script in validate-skills validate-versions validate-reference-links validate-commands validate-artifact-paths; do
  start "$script" node "scripts/$script.js"
done
start validate-lifecycle node scripts/validate-lifecycle.js --profile ../../factory.json
start shared-references node scripts/sync-shared-references.js --check
start routing-evals node scripts/run-evals.js --min-rank1 95
start unit-tests node --test scripts/*-test.js scripts/lib/*-test.js
for test in hooks/*-test.sh; do
  start "$(basename "$test" .sh)" bash "$test"
done

failed=0
for i in "${!pids[@]}"; do
  if wait "${pids[$i]}"; then
    echo "pass  ${names[$i]}"
  else
    echo "FAIL  ${names[$i]}"
    cat "$logs/${names[$i]}"
    failed=1
  fi
done
exit "$failed"
