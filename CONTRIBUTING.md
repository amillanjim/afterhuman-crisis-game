# Contributing to Afterhuman Crisis

Write in English. **The naming formats below are mandatory.** Preserve the literal prefixes, separators, spacing and file extensions. Replace each placeholder with the value for the current change.

- `NNNN` is the next unused four-digit number, padded with leading zeros. ADRs and Specs have independent sequences.
- `TICKET-ID` is the assigned ticket ID, including its original case. Use the same ID in the Task, PR body and branch.
- Write `short-title`, `verb-objective` and `short-description` in lowercase kebab-case. Use a single hyphen between words.

## ADRs

| Field | Required format | Valid example |
| --- | --- | --- |
| File path | `docs/adr/ADR-NNNN-short-title.md` | `docs/adr/ADR-0001-use-postgresql.md` |
| YAML ID | `id: ADR-NNNN` | `id: ADR-0001` |
| Markdown heading | `# <Decision title>` | `# Use PostgreSQL` |

Create an architecture decision record (ADR) for one architectural choice.

1. Check existing decisions for the affected contexts, paths and contracts. Follow the [ADR lifecycle](#adr-lifecycle) when replacing a decision.
2. Copy the [ADR template](docs/adr/template.md) to the required path. Match the YAML ID to the filename and the YAML title to the Markdown heading.
3. Set the status to `proposed`. Fill in the date, contexts, scope and decision. Give each rule an ID, map it to a check or review procedure, and reference applicable contract revisions and source documents.
4. Explain the context, alternatives, trade-offs and consequences in Markdown. Submit the proposal for independent review.

### ADR lifecycle

Use Git for revisions and independent PR review for approval. A proposal cannot authorize itself.

| Status | How to use the decision |
| --- | --- |
| `accepted` | Apply the rules within scope. Only accepted decisions govern implementation. |
| `proposed` or `rejected` | Treat the record as informational. |
| `deprecated` | Require explicit migration guidance and an end condition. |
| `superseded` | Follow `superseded_by` to an accepted successor and verify its scope. |

To change a decision, propose a replacement with a new ID. Preserve the original record. In the same PR, update both records' statuses and links (`supersedes` and `superseded_by`), affected contracts and checks.

## Specs

| Field | Required format | Valid example |
| --- | --- | --- |
| File path | `docs/specs/SPEC-NNNN-short-title.md` | `docs/specs/SPEC-0001-authentication.md` |
| Markdown heading | `# SPEC-NNNN — <feature>` | `# SPEC-0001 — Authentication` |

Create a Spec to define observable feature behavior when several Tasks share requirements or the feature needs design decisions.

1. Copy the [Spec template](docs/specs/template.md) to the required path. Use the same Spec ID in the filename and heading.
2. Record the status, owner and revision. Describe who benefits, the expected outcome, how to measure it, scope, constraints and open decisions.
3. Give each acceptance criterion an ID. Fill in Given, When, Then and Verification. Record the assumption being tested and what result would change the plan.

For example, `docs/specs/SPEC-0001-authentication.md` can cover login, session renewal and logout. For `AC-01`, given an existing account, when the user submits valid credentials, then the new session grants access to a protected resource. Verify this by requesting that resource with the new session.

## Tasks

| Field | Required format | Valid example |
| --- | --- | --- |
| Markdown filename | `TICKET-ID-verb-objective.md` | `PROJ-123-implement-login-endpoint.md` |
| Markdown heading | `# TICKET-ID Verb objective` | `# PROJ-123 Implement login endpoint` |

Use **Task** for one unit of work. For a small, self-contained change, record the acceptance criteria directly in the Task. When several Tasks implement a Spec, link each one to the relevant criteria and revision.

1. Copy the [Task template](factory/task.md) into the issue or work note. Follow the ticket ID with a space, a capitalized action verb and its objective.
2. When saving a Markdown file, derive the filename from the heading. Keep the ticket ID intact and convert the verb and objective to kebab-case.
3. Record the objective, dependencies, scope and acceptance criteria. Describe the change and recovery steps. Before handoff, record the revision, changed paths and evidence for each criterion.

For example, `PROJ-123` implements the login endpoint and references `AC-01` in `SPEC-0001`.

## Pull Requests

| Field | Required format | Valid example |
| --- | --- | --- |
| PR title with scope | `type(scope): description` | `feat(auth): add login endpoint` |
| PR title without scope | `type: description` | `docs: update setup guide` |

The title must describe the full change. Choose a [type](#types) and follow the [commit rules](#commits-standards) for the optional scope and breaking changes. Fill in the [pull request template](.github/pull_request_template.md).

1. **Task and outcome** — Link the Task, identify the ticket, explain the goal and summarize the changes. Use `Closes PROJ-123` when completing that ticket or `Closes #123` for a GitHub issue.
2. **Verification** — Map each criterion to observed evidence and explain how to reproduce it. Identify skipped checks and give the reason for each.
3. **Risks and recovery** — Link relevant ADRs, describe remaining risks and open decisions, and explain how to undo the change.

Request independent review after opening the PR.

## Branch naming

| Field | Required format | Valid example |
| --- | --- | --- |
| Branch name | `type/TICKET-ID/short-description` | `feat/PROJ-123/login-endpoint` |

Create a short-lived branch from `main`. The name must contain exactly three nonempty segments separated by forward slashes.

### Types

Use one of these lowercase types for each branch, PR title and commit subject.

| Type | Purpose |
| --- | --- |
| `feat` | Add a feature |
| `fix` | Correct a defect |
| `refactor` | Restructure code while preserving behavior |
| `docs` | Update documentation |
| `chore` | Maintain the project or tooling |
| `test` | Add or update tests |

## Commits standards

| Field | Required format | Valid example |
| --- | --- | --- |
| Commit subject with scope | `type(scope): description` | `feat(auth): add login endpoint` |
| Commit subject without scope | `type: description` | `docs: update setup guide` |

Every commit must follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). The following rules apply to both commit subjects and PR titles.

- A [type](#types) and a description are required. Put exactly one space after the colon.
- The scope is optional. When present, enclose the affected component in parentheses immediately after the type.
- For a breaking change, insert `!` immediately before the colon. The required forms are `type(scope)!: description` and `type!: description`, as in `feat(api)!: change login response format`.
