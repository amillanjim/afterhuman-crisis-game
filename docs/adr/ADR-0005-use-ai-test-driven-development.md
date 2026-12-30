---
id: ADR-0005
title: "Use AI test-driven development"
status: proposed
date: "2026-12-29"
contexts: ["Factory", "Game"]
scope: ["factory/**", "game/**"]
decision: "Have agents turn acceptance criteria into failing tests or evals before they implement behavior."
rules:
  - id: R1
    must: "Record a test or eval failing for the expected reason before implementing the behavior."
  - id: R2
    must: "Make the smallest change that passes, then refactor while the affected checks stay green."
  - id: R3
    must_not: "Weaken, delete or skip a check to make a candidate pass."
  - id: R4
    must: "Use evals with fixed cases and a recorded baseline when AI output varies between runs."
  - id: R5
    must: "Send a check that contradicts its criterion back to Define or Plan."
contracts: []
verification:
  - rule_ids: [R1, R2]
    check: "Review procedure: run the new checks on the base revision and the candidate, then compare the results."
  - rule_ids: [R3, R5]
    check: "Review procedure: inspect every changed or removed check and trace the reason to its criterion."
  - rule_ids: [R4]
    check: "Review procedure: confirm the cases, thresholds and baseline predate the candidate results."
references: ["AGENTS.md", "docs/adr/ADR-0004-use-spec-driven-development.md"]
supersedes: []
superseded_by: null
---

# Use AI test-driven development

## Context and rationale

An agent can produce code that looks right and then write tests that confirm whatever the code does. A check that fails first shows that it detects the missing behavior. It also gives the agent an objective target.

AI test-driven development applies that cycle to agents:

1. **Specify** — Take a criterion from the [Spec or Task](ADR-0004-use-spec-driven-development.md).
2. **Red** — Write a check and confirm that it fails for the expected reason.
3. **Green** — Implement the smallest change that passes.
4. **Refactor** — Improve the code while the checks stay green.

Tests cover deterministic behavior. Evals extend the same cycle to prompts, skills and AI behavior, where one passing run proves little. Writing tests after implementation is faster at first but loses the evidence that they can fail.

## Consequences

- Each behavior change leaves a regression check and evidence that it can detect the problem.
- Evals add cost and need thresholds chosen before the results are known.
- Documentation and configuration without behavior need suitable checks rather than artificial tests.
- Test-first does not replace independent verification. The same agent can misread a criterion in both the test and the code.
- Human playtesting still judges how the game feels.

## Example (optional)

For a zombie that must search after losing sight of the player, R1 requires a test that fails because the zombie stays idle. A missing import is a setup failure and does not count.
