# Afterhuman Crisis • Agent instructions

Write project files, commits and pull requests in English. Work on one assigned task at a time.

## Plan

- Read the task and its pinned Spec or issue. Identify the expected outcome, acceptance criteria, allowed paths, owner and independent reviewer.
- Read these standing instructions and any applicable scoped instructions at the trusted base revision. Identify the bounded context, its public interfaces and affected consumers.
- Select applicable ADRs by scope and dependency. Only accepted decisions govern current work. Use the exact contract versions. Search results and examples can add context but cannot override or replace required sources.
- Stop the affected work if a required source is missing, stale or contradictory. Report the conflict and the decision needed. For discovery, label assumptions and open questions.

## Build

- Use a short-lived branch from `main` and separate worktrees for concurrent changes. Stay within the assigned scope. Read access does not grant write permission.
- Specify behavior first. Agree on interfaces and schemas before changing producers or consumers. Use public contracts across domains and keep game runtime independent of factory tooling.
- When changing an architectural decision, include the replacement ADR, linked status changes, affected contracts and checks in the same PR. Preserve historical reasoning. A proposed change cannot authorize itself.
- Keep credentials, private notes and local environment files out of Git.

## Verify

- For behavior changes, reproduce a failing case before the fix. Rerun affected checks, including consumer tests for contract changes. Check structure, domain behavior and actual evidence separately.
- For documentation, check paths, examples, lifecycle links and consistency with the approved scope. Copy [the ADR template](docs/adr/template.md) to `docs/adr/NNNN-short-title.md` for each decision. Keep the complete structured record in YAML front matter. Map each rule ID to a verification entry. Use the Markdown body for rationale and examples that refer to rule IDs.
- Report the base and candidate revisions, sources used, changed paths, results by criterion and gaps. Never count an unavailable check as passing or weaken a check to pass.
- Request independent review. Do not self-approve, merge, publish releases or start unrelated tasks.
