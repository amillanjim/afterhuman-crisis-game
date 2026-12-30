---
id: ADR-0009
title: "Use trunk-based development"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["**"]
decision: "Integrate all work into main through small, short-lived branches."
rules:
  - id: R1
    must: "Create each branch from main and merge it back as soon as its Task is accepted."
  - id: R2
    must: "Keep main in a working state after every merge."
  - id: R3
    must: "Split large work into increments that can be merged independently."
  - id: R4
    must: "Keep incomplete behavior disabled or unreachable in main."
  - id: R5
    must_not: "Maintain long-lived development, integration or environment branches."
contracts: []
verification:
  - rule_ids: [R1, R3, R5]
    check: "Review procedure: inspect branch age, base and diff size, and list remaining remote branches."
  - rule_ids: [R2]
    check: "Required checks on main. Only contribution checks exist today."
  - rule_ids: [R4]
    check: "Review procedure: confirm incomplete behavior cannot be reached from the default configuration."
references: ["CONTRIBUTING.md", "docs/adr/ADR-0008-use-traceable-git-conventions.md"]
supersedes: []
superseded_by: null
---

# Use trunk-based development

## Context and rationale

Agents can produce changes faster than long-lived branches can absorb them. Frequent integration into one trunk exposes conflicts early and gives every agent a current base.

Git Flow separates development and release branches, which helps when several versions need support. This project has no released version, and the extra branches would delay integration.

This record fixes the branching model only. The CI/CD workflow, environments, release tags and promotion rules are deliberately undecided and need their own ADRs.

## Consequences

- Every agent starts from the same recent code, and conflicts stay small.
- Work must be divided into increments that leave `main` usable.
- Incomplete features may need flags, which require later cleanup.
- `main` needs build and test checks before R2 can be enforced for game code.
- Revisit the model if the project must support several released versions at once.
