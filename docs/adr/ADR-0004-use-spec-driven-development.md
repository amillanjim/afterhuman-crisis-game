---
id: ADR-0004
title: "Use spec-driven development"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["docs/specs/**", "factory/**", "game/**"]
decision: "Define observable behavior and acceptance criteria before implementing a change."
rules:
  - id: R1
    must: "Give every behavior change testable acceptance criteria before Build starts."
  - id: R2
    must: "Use a Spec when several Tasks share requirements or a feature needs design decisions."
  - id: R3
    must: "Link each implementing Task to its criterion IDs and Spec revision."
  - id: R4
    must_not: "Change a requirement during Build to match the implementation."
contracts: []
verification:
  - rule_ids: [R1, R2, R3]
    check: "Review procedure: trace each changed behavior to a criterion and Spec revision that predate the implementation."
  - rule_ids: [R4]
    check: "Review procedure: compare the Spec at the Task's pinned revision with the candidate and explain any difference."
references: ["CONTRIBUTING.md", "docs/specs/template.md"]
supersedes: []
superseded_by: null
---

# Use spec-driven development

## Context and rationale

Agents implement quickly and fill gaps with plausible assumptions. A Spec exposes those assumptions while they are cheap to change and gives the implementer and the verifier the same definition of done.

Prompting an agent directly and refining the result is faster for a single change. The intent then lives in a conversation that later agents cannot see or verify against.

## Consequences

- Implementation, tests and verification share one source of expected behavior.
- Work starts later because the criteria come first. Small, self-contained changes can keep them in the Task.
- A wrong requirement sends work back to Define and updates the Spec revision before Build continues.
- Revisit the threshold for a separate Spec if small changes regularly wait on documentation.

## Example (optional)

Under R4, an implementer who finds a criterion impossible stops and returns it to Define. Rewriting the criterion to match the code is not allowed.
