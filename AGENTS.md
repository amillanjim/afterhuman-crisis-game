# Afterhuman Crisis • Agent instructions

Write project files, commits and pull requests in English. Follow the [contributing guide](CONTRIBUTING.md) for naming. Work on one assigned task at a time.

## Plan

- Read the pinned Spec or issue, these instructions and applicable scoped instructions at the trusted base. Identify the outcome, criteria, allowed paths, affected domains, consumers and independent reviewer.
- Find decisions by ID, bounded context, path, contract and dependency. Load every applicable accepted rule, its check references and exact contract versions. Read the Markdown rationale and examples on demand. Search can supplement required sources.
- Stop affected work on missing, stale or conflicting requirements. Report the decision needed. Label assumptions during discovery.

## Build

- Use a short-lived branch from `main` and separate worktrees for concurrent changes. Stay within the assigned write scope. Keep credentials, private notes and local environment files out of Git.
- Specify behavior and agree on interfaces before changing producers or consumers. Use public contracts across domains. Keep the game runtime independent of factory tooling.

## Architecture decisions

- Copy [the template](docs/adr/template.md) to `docs/adr/ADR-NNNN-short-title.md` for one decision. Use the next unused ID. Keep rules in YAML front matter. Explain trade-offs in Markdown. Use Git for revisions and PR reviews for approval.
- Only `accepted` decisions govern. Treat `proposed` and `rejected` records as informational. For `deprecated` records, require explicit migration guidance and an end condition. Follow `superseded` links to an accepted successor and verify scope.
- Replace a changed decision with a new ID. Preserve history and update both links, affected contracts and checks in the same PR. A proposal cannot authorize itself.

## Verify

- Map each rule ID to a check or review procedure. Keep run results in verification reports. A check reference alone proves nothing about execution.
- For behavior changes, reproduce a failing case first. Rerun affected checks, including consumer tests for contract changes. Check structure, behavior and evidence separately. For documentation, verify paths, examples, links and scope.
- Report base and candidate revisions, sources, paths, results by criterion and gaps. Never weaken checks or count unavailable checks as passing.
- Request independent review. Do not self-approve, merge, publish releases or start unrelated tasks.
