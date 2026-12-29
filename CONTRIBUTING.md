# Contributing to Afterhuman Crisis

Write project files, commits and pull requests in English. Use the same ticket ID in the Task, branch and pull request. The examples below use a fictional ticket, `PROJ-123`.

## Specs and Tasks

A **Spec** describes how a feature should behave and how to verify that behavior. A **Task** describes one piece of work and the evidence needed to close it. Use **Task** as the English term for *tarea*.

For example, `SPEC-0001-authentication.md` might require that valid credentials start a session. Separate Tasks can implement login, session renewal and logout. The login Task links to the Spec and records how the developer verified that the new session grants access to a protected resource.

Use a Spec when several Tasks share requirements or the feature needs design decisions. For a small, self-contained change, a Task with clear acceptance criteria can stand alone.

| Document | File pattern | Example |
| --- | --- | --- |
| [Task](factory/task.md) | `TICKET-ID-verb-objective.md` | `PROJ-123-implement-login-endpoint.md` |
| [Spec](docs/specs/template.md) | `docs/specs/SPEC-NNNN-short-title.md` | `docs/specs/SPEC-0001-authentication.md` |
| [Architecture decision record](docs/adr/template.md) | `docs/adr/ADR-NNNN-short-title.md` | `docs/adr/ADR-0001-use-postgresql.md` |

Start the Task heading with the ticket ID followed by an action verb and its objective, as in `# PROJ-123 Implement login endpoint`. Use lowercase words joined by hyphens after the ID in filenames and branch descriptions.

Use four digits for Spec and ADR numbers. Each series has its own sequence. Record the context, decision and consequences of an architectural choice in an ADR. Follow the [ADR lifecycle](AGENTS.md#architecture-decisions) for review and subsequent changes.

## Branches

Create a short-lived branch from `main` using `type/TICKET-ID/short-description`, for example `feat/PROJ-123/login-endpoint`.

| Type | Purpose |
| --- | --- |
| `feat` | Add a feature |
| `fix` | Correct a defect |
| `refactor` | Restructure code while preserving behavior |
| `docs` | Update documentation |
| `chore` | Maintain the project or tooling |
| `test` | Add or update tests |

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Write the subject as `type(scope): description`. The scope is optional. Use `!` before the colon to flag a breaking change.

```text
feat(auth): add login endpoint
fix(auth): handle expired sessions
docs: update setup guide
feat(api)!: change login response format
```

## Pull requests

Use the same format for the PR title, for example `feat(auth): add login endpoint`. Fill in the [pull request template](.github/pull_request_template.md).

- **Task and outcome** — Link the Task, explain the goal and summarize the changes. Use `Closes PROJ-123` when the PR completes that ticket. For a GitHub issue, use its issue reference, such as `Closes #123`.
- **Verification** — Explain how to reproduce the checks and provide evidence for each acceptance criterion.
- **Risks and recovery** — Describe relevant risks, link related decisions and explain how to undo the change.
