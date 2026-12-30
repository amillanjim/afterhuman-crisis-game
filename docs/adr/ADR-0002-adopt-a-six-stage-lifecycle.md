---
id: ADR-0002
title: "Adopt a six-stage agentic lifecycle"
status: proposed
date: "2026-12-29"
contexts: ["Factory"]
scope: ["factory/**", "docs/specs/**", "AGENTS.md"]
decision: "Move every change through Define, Plan, Build, Verify, Review and Ship, with Plan, Build and Verify as the core loop."
rules:
  - id: R1
    must: "Meet a stage's exit condition before starting the next stage."
  - id: R2
    must: "Return failed work to the stage that owns the problem and repeat every later stage for the new candidate."
  - id: R3
    must: "Record a reason when a stage does not apply to a change."
  - id: R4
    must_not: "Let an agent merge or release without separately granted authority."
contracts: []
verification:
  - rule_ids: [R1, R2, R3]
    check: "Review procedure: trace the Task, PR and any release record through the exit conditions in factory/WORKFLOW.md."
  - rule_ids: [R4]
    check: "Review procedure: identify who authorized the merge and the release, and where that is recorded."
references: ["factory/WORKFLOW.md", "factory/task.md", "AGENTS.md"]
supersedes: []
superseded_by: null
---

# Adopt a six-stage agentic lifecycle

## Context and rationale

Plan → Build → Verify describes how to complete a Task. It does not say where a well-defined Task comes from or how verified work reaches users. Agents need explicit entry and exit conditions at both ends to operate the whole process.

Keeping three stages and treating the rest as informal steps was the closest alternative. It would leave idea refinement, the QA gate and release outside the factory's control.

[The lifecycle guide](../../factory/WORKFLOW.md) defines each stage's input, output and exit condition.

## Consequences

- Every handoff between agents has a defined input and output.
- Small changes carry some extra structure. The guide allows short records to limit that cost.
- The Task template keeps its three sections, so existing Tasks and the validator still work.
- Release authority and the release record remain open. Settle them before the first Ship stage.
- Revisit a stage if completed work shows it never catches a problem.
