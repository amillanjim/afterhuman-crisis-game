# Afterhuman Crisis • Agent instructions

Write project files, commits and pull requests in English. Work on one assigned task at a time.

The [naming rules in CONTRIBUTING.md](CONTRIBUTING.md) are mandatory. Before creating an ADR, Spec, Task, pull request, branch or commit, consult the relevant section and any linked rules. Correct naming errors before proceeding.

## Plan

Start with these instructions at the trusted base revision. Reuse context already loaded for the same revision.

1. **Task.** Read the assignment and its pinned issue or Spec, if any. For a shared Spec, start with the outcome, scope and linked criteria. Include any cross-cutting requirements. A self-contained Task can supply its own criteria.
2. **Scope.** Identify allowed paths, constraints, dependencies, owner and independent reviewer. Read applicable `AGENTS.md` files at the trusted base from the repository root down to each affected directory. Identify affected domains, public interfaces and consumers.
3. **Decisions.** Screen ADR front matter by ID, `contexts`, `scope`, `contracts` and dependencies. Follow the [decision lifecycle](#architecture-decisions). Read every applicable accepted rule, its verification references and the exact contract revisions. Consult Markdown rationale and examples as needed.
4. **Implementation.** Inspect the affected code, tests or documents. Use search to locate sources. Verify requirements against the sources themselves.

Before editing, match each applicable criterion and rule ID to a check or review procedure. If new paths or dependencies emerge, revisit the affected steps. Stop affected work on missing, stale or conflicting requirements and report the decision needed. Label assumptions during discovery.

## Build

- Use a short-lived branch from `main` and separate worktrees for concurrent changes. Stay within the assigned write scope. Keep credentials, private notes and local environment files out of Git.
- Specify behavior and agree on interfaces before changing producers or consumers. Use public contracts across domains. Keep the game runtime independent of factory tooling.

## Architecture decisions

- Follow the [ADR instructions](CONTRIBUTING.md#adrs) for one decision per record. Use Git for revisions and PR reviews for approval.
- Only `accepted` decisions govern. Treat `proposed` and `rejected` records as informational. For `deprecated` records, require explicit migration guidance and an end condition. Follow `superseded` links to an accepted successor and verify scope.
- Replace a changed decision with a new ID. Preserve history and update both links, affected contracts and checks in the same PR. A proposal cannot authorize itself.

## Verify

- Record observed results by rule ID in verification reports. A check reference alone proves nothing about execution.
- For behavior changes, reproduce a failing case first. Rerun affected checks, including consumer tests for contract changes. Check structure, behavior and evidence separately. For documentation, verify paths, examples, links and scope.
- Report base and candidate revisions, sources, paths, results by criterion and gaps. Never weaken checks or count unavailable checks as passing.
- Request independent review. Do not self-approve, merge, publish releases or start unrelated tasks.
