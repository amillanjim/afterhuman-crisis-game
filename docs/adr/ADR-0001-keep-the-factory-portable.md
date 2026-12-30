---
id: ADR-0001
title: "Keep the factory portable and separate from the game"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["factory/**", "game/**"]
decision: "Build the agentic software factory as a set of reusable modules with no dependency on this game."
rules:
  - id: R1
    must_not: "Make game code, builds or runtime behavior depend on factory code or agents."
  - id: R2
    must_not: "Hard-code this game's names, rules, paths or decisions in a reusable factory module."
  - id: R3
    must: "Supply project-specific facts to factory modules through configuration, Tasks, Specs and ADRs."
  - id: R4
    must: "Assign each reusable module one primary responsibility: Know, Do or Verify."
contracts: []
verification:
  - rule_ids: [R1]
    check: "Review procedure: list imports, build steps and runtime calls in game/ and confirm none resolve to factory/."
  - rule_ids: [R2, R3]
    check: "Review procedure: search reusable modules for project names and paths, then trace each project fact to its input."
  - rule_ids: [R4]
    check: "Review procedure: name the module's responsibility and its public inputs and outputs."
references: ["AGENTS.md"]
supersedes: []
superseded_by: null
---

# Keep the factory portable and separate from the game

## Context and rationale

The repository holds two products: a zombie survival game and the factory of AI agents that develops it. The goal is a factory in which agents operate and orchestrate the full development lifecycle, and which other projects can adopt.

| Responsibility | Question it answers | Examples |
| --- | --- | --- |
| Know | What applies to this work? | Instructions, Specs, accepted ADRs, context selection |
| Do | What may the agent change, and how? | Skills, commands, permissions, isolated workspaces |
| Verify | What evidence allows progress? | Tests, evals, independent verification, gates |

Two repositories would enforce the separation more strongly. That adds version coordination before any module is stable, so the factory starts here behind an explicit boundary.

## Consequences

- Another project can adopt modules without copying game code or decisions.
- Shared behavior needs a declared input even when a hard-coded value would be quicker.
- `factory/tasks/` holds this project's work records. It travels with the project and is not a reusable module.
- Portability stays an assumption until a module is installed in a second repository. Do that before calling the factory reusable.
- Revisit the single repository when a second project consumes the factory or release cadences diverge.

## Example (optional)

Under R2, a verification module cannot contain a zombie detection radius. Under R3, it reads that value from the Spec it is asked to verify.
