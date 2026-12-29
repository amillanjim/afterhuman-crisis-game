# Agent guide for Afterhuman Crisis

Read [AGENTS.md](AGENTS.md) before starting work. Write in English. Use the assigned ticket ID throughout the Task, pull request and branch. The examples use fictional IDs and illustrate a login feature.

## ADRs

Create an architecture decision record (ADR) for one architectural choice.

1. Check existing decisions for the affected contexts, paths and contracts. Follow the [decision lifecycle](AGENTS.md#architecture-decisions) when replacing a decision.
2. Copy the [ADR template](docs/adr/template.md) to `docs/adr/ADR-NNNN-short-title.md`. Use the next unused four-digit ADR number. Match the YAML ID to the filename.
3. Set the status to `proposed`. Fill in the date, contexts, scope and decision. Give each rule an ID, map it to a check or review procedure, and reference applicable contract revisions and source documents.
4. Explain the context, alternatives, trade-offs and consequences in Markdown. Submit the proposal for independent review. Only accepted decisions govern implementation.

For example, `docs/adr/ADR-0001-use-postgresql.md` records why the team chose PostgreSQL for session storage.

## Specs

Create a Spec to define observable feature behavior when several Tasks share requirements or the feature needs design decisions.

1. Copy the [Spec template](docs/specs/template.md) to `docs/specs/SPEC-NNNN-short-title.md`. Use the next unused four-digit Spec number. Start the heading with the same Spec ID.
2. Record the status, owner and revision. Describe who benefits, the expected outcome, how to measure it, scope, constraints and open decisions.
3. Give each acceptance criterion an ID. Fill in Given, When, Then and Verification. Record the assumption being tested and what result would change the plan.

For example, `docs/specs/SPEC-0001-authentication.md` can cover login, session renewal and logout. For `AC-01`, given an existing account, when the user submits valid credentials, then the new session grants access to a protected resource. Verify this by requesting that resource with the new session.

## Tasks

Use **Task** for one unit of work. For a small, self-contained change, record the acceptance criteria directly in the Task. When several Tasks implement a Spec, link each one to the relevant criteria and revision.

1. Copy the [Task template](factory/task.md) into the issue or work note. Start the heading with `# TICKET-ID Verb objective`.
2. When saving a Markdown file, use `TICKET-ID-verb-objective.md`. Keep the ticket ID intact and join the remaining lowercase words with hyphens.
3. Record the objective, dependencies, scope and acceptance criteria. Describe the change and recovery steps. Before handoff, record the revision, changed paths and evidence for each criterion.

For example, `PROJ-123-implement-login-endpoint.md` starts with `# PROJ-123 Implement login endpoint` and references `SPEC-0001` criterion `AC-01`.

## Pull Requests

Use `type(scope): description` for the title, for example `feat(auth): add login endpoint`. Follow the [commit standards](#commits-standards) for scope and breaking changes. Fill in the [pull request template](.github/pull_request_template.md).

1. **Task and outcome** — Link the Task, identify the ticket, explain the goal and summarize the changes. Use `Closes PROJ-123` when completing that ticket or `Closes #123` for a GitHub issue.
2. **Verification** — Map each criterion to observed evidence and explain how to reproduce it. Identify skipped checks and give the reason for each.
3. **Risks and recovery** — Link relevant ADRs, describe remaining risks and open decisions, and explain how to undo the change.

Request independent review after opening the PR.

## Branch naming

Create a short-lived branch from `main` using `type/TICKET-ID/short-description`. Choose the type below, preserve the ticket ID and join lowercase words with hyphens in the description.

For example, use `feat/PROJ-123/login-endpoint` for the login Task.

### Types

| Type | Purpose |
| --- | --- |
| `feat` | Add a feature |
| `fix` | Correct a defect |
| `refactor` | Restructure code while preserving behavior |
| `docs` | Update documentation |
| `chore` | Maintain the project or tooling |
| `test` | Add or update tests |

## Commits standards

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Choose a [type](#types) that describes the change in the commit. Write the subject as `type(scope): description`. Omit the parentheses when the scope is absent. Use `!` before the colon to flag a breaking change.

```text
feat(auth): add login endpoint
fix(auth): handle expired sessions
docs: update setup guide
feat(api)!: change login response format
```
