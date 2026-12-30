# Afterhuman Crisis • Agent instructions

Write project files, commits and pull requests in English. Work on one assigned task at a time.

The [naming rules in CONTRIBUTING.md](CONTRIBUTING.md) are mandatory. Before creating an ADR, Spec, Task, pull request, branch or commit, consult the relevant section and any linked rules. Correct naming errors before proceeding.

## Plan

Read the current handoff in [the tracker](docs/PROGRESS.md) and consult the [project overview](docs/PROJECT.md) as needed. The tracker does not assign work. When progress changes, update the tracker in the same PR where scope permits. Otherwise provide the proposed update in the handoff. Link observed evidence and record the next action.

Start with these instructions at the trusted base revision. Reuse context already loaded for the same revision.

Work moves through the [six lifecycle stages](factory/WORKFLOW.md). Find the stage and your role for the assigned Task, then use the matching [factory skill](factory/SKILLS.md). [factory.json](factory.json) gives the skills this project's paths and approval authority. These instructions and accepted ADRs take precedence over a skill.

1. **Task.** Read the assignment and its pinned issue or Spec, if any. For a shared Spec, start with the outcome, scope and linked criteria. Include any cross-cutting requirements. A self-contained Task can supply its own criteria.
2. **Scope.** Identify allowed paths, constraints, dependencies, owner and independent reviewer. Read applicable `AGENTS.md` files at the trusted base from the repository root down to each affected directory. Identify affected domains, public interfaces and consumers.
3. **Decisions.** Screen ADR front matter by ID, `contexts`, `scope`, `contracts` and dependencies. Follow the [decision lifecycle](#architecture-decisions). Read every applicable accepted rule, its verification references and the exact contract revisions. Consult Markdown rationale and examples as needed.
4. **Implementation.** Inspect the affected code, tests or documents. Use search to locate sources. Verify requirements against the sources themselves.

Before editing, match each applicable criterion and rule ID to a check or review procedure. If new paths or dependencies emerge, revisit the affected steps. Stop affected work on missing, stale or conflicting requirements and report the decision needed. Label assumptions during discovery.

## Build

- Use a short-lived branch from `main` and separate worktrees for concurrent changes. Stay within the assigned write scope. Keep credentials, private notes and local environment files out of Git.
- Specify behavior and agree on interfaces before changing producers or consumers. Use public contracts across domains. Keep the game runtime independent of factory tooling.

## Architecture decisions

Use the [ADR lifecycle](CONTRIBUTING.md#adr-lifecycle) to determine which decisions govern the affected scope. Follow the [ADR instructions](CONTRIBUTING.md#adrs) when proposing or replacing a decision.

## Verify

- Record observed results by rule ID in verification reports. A check reference alone proves nothing about execution.
- For behavior changes, reproduce a failing case first. Rerun affected checks, including consumer tests for contract changes. Check structure, behavior and evidence separately. For documentation, verify paths, examples, links and scope.
- Report base and candidate revisions, sources, paths, results by criterion and gaps. Never weaken checks or count unavailable checks as passing.
- Request independent review. Do not self-approve, merge, publish releases or start unrelated tasks.
