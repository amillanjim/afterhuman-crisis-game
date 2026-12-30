---
id: ADR-0008
title: "Use traceable Git conventions"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["**"]
decision: "Make every change traceable from its Task to its branch, commits and pull request."
rules:
  - id: R1
    must: "Use the branch, commit and pull request formats in CONTRIBUTING.md."
  - id: R2
    must: "Carry the same ticket ID in the Task, branch and pull request body."
  - id: R3
    must: "Change main only through a pull request that passes the required checks."
  - id: R4
    must: "Use a separate worktree for each concurrent change."
  - id: R5
    must_not: "Commit credentials, private notes or local environment files."
contracts: []
verification:
  - rule_ids: [R1, R2]
    check: "Contribution rules check in .github/validate.py."
  - rule_ids: [R3]
    check: "GitHub rulesets on main: pull request and Contribution rules check required."
  - rule_ids: [R4, R5]
    check: "Review procedure: inspect the worktree list and the candidate diff."
references: ["CONTRIBUTING.md", ".github/workflows/contributions.yml", "AGENTS.md"]
supersedes: []
superseded_by: null
---

# Use traceable Git conventions

## Context and rationale

Several agents will change this repository, often without shared context. Git has to show why a change exists, which Task requested it and what was checked.

Consistent names make that history readable by people and tools, and separate worktrees keep concurrent agents from overwriting each other. Free-form names need less effort but cannot be validated or traced reliably.

[The contributing guide](../../CONTRIBUTING.md) remains the source for exact formats.

## Consequences

- CI can reject malformed branches, commits and pull requests before review.
- Agents must have a ticket ID before they create a branch.
- The validator checks every commit subject in a PR, so GitHub's default merge commit from **Update branch** fails. Update with rebase.
- The secret and worktree rules rely on review until they have automated checks.
- Revisit the formats if they block legitimate work more often than they improve traceability.
